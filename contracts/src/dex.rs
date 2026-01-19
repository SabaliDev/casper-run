use odra::prelude::*;
use odra::casper_types::U512;

#[odra::module]
pub struct ConstantProductDEX {
    token_a_reserve: Var<U512>,
    token_b_reserve: Var<U512>,
    total_shares: Var<U512>,
    shares: Mapping<Address, U512>,
}

#[odra::module]
impl ConstantProductDEX {
    pub fn init(&mut self) {
        self.token_a_reserve.set(U512::zero());
        self.token_b_reserve.set(U512::zero());
        self.total_shares.set(U512::zero());
    }

    pub fn add_liquidity(&mut self, amount_a: U512, amount_b: U512) {
        // Core logic: x * y = k
        let caller = self.env().caller();
        let reserve_a = self.token_a_reserve.get_or_default();
        let reserve_b = self.token_b_reserve.get_or_default();
        
        let shares = if reserve_a.is_zero() && reserve_b.is_zero() {
            // Initial liquidity
            U512::from(1000) // Simplified
        } else {
            // Simplified share calculation
            (amount_a * self.total_shares.get_or_default()) / reserve_a
        };

        self.token_a_reserve.set(reserve_a + amount_a);
        self.token_b_reserve.set(reserve_b + amount_b);
        
        let current_shares = self.shares.get_or_default(&caller);
        self.shares.set(&caller, current_shares + shares);
        
        let total = self.total_shares.get_or_default();
        self.total_shares.set(total + shares);
    }

    pub fn get_reserves(&self) -> (U512, U512) {
        (self.token_a_reserve.get_or_default(), self.token_b_reserve.get_or_default())
    }
}

#[cfg(test)]
mod tests {
    use super::ConstantProductDEX;
    use odra::host::{Deployer, NoArgs};
    use odra::casper_types::U512;

    #[test]
    fn test_dex_liquidity() {
        let env = odra_test::env();
        let mut dex = ConstantProductDEX::deploy(&env, NoArgs);
        
        dex.add_liquidity(U512::from(1000), U512::from(1000));
        let (res_a, res_b) = dex.get_reserves();
        assert_eq!(res_a, U512::from(1000));
        assert_eq!(res_b, U512::from(1000));
    }
}
