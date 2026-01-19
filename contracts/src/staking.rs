use odra::prelude::*;
use odra::casper_types::U512;

#[odra::module]
pub struct Staking {
    balances: Mapping<Address, U512>,
    total_staked: Var<U512>,
}

#[odra::module]
impl Staking {
    pub fn init(&mut self) {
        self.total_staked.set(U512::zero());
    }

    pub fn stake(&mut self, amount: U512) {
        let caller = self.env().caller();
        let current_balance = self.balances.get_or_default(&caller);
        
        // Transfer logic would go here in a real contract
        // For the speedrun, we simulate the state update
        self.balances.set(&caller, current_balance + amount);
        
        let total = self.total_staked.get_or_default();
        self.total_staked.set(total + amount);
    }

    pub fn unstake(&mut self, amount: U512) {
        let caller = self.env().caller();
        let current_balance = self.balances.get_or_default(&caller);
        
        if current_balance >= amount {
            self.balances.set(&caller, current_balance - amount);
            let total = self.total_staked.get_or_default();
            self.total_staked.set(total - amount);
        }
    }

    pub fn get_balance(&self, address: Address) -> U512 {
        self.balances.get_or_default(&address)
    }

    pub fn get_total_staked(&self) -> U512 {
        self.total_staked.get_or_default()
    }
}

#[cfg(test)]
mod tests {
    use super::Staking;
    use odra::host::{Deployer, NoArgs};
    use odra::casper_types::U512;

    #[test]
    fn test_staking() {
        let env = odra_test::env();
        let mut staking = Staking::deploy(&env, NoArgs);
        let user = env.get_account(1);
        
        env.set_caller(user);
        staking.stake(U512::from(1000));
        assert_eq!(staking.get_balance(user), U512::from(1000));
        assert_eq!(staking.get_total_staked(), U512::from(1000));
        
        staking.unstake(U512::from(500));
        assert_eq!(staking.get_balance(user), U512::from(500));
        assert_eq!(staking.get_total_staked(), U512::from(500));
    }
}
