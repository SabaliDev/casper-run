use odra::prelude::*;
use odra::casper_types::U512;

#[odra::odra_type]
pub struct Bet {
    pub amount: U512,
    pub is_yes: bool,
}

#[odra::module]
pub struct PredictionMarket {
    yes_votes: Var<U512>,
    no_votes: Var<U512>,
    is_resolved: Var<bool>,
    winner: Var<bool>, // true for Yes, false for No
    bets: Mapping<Address, Bet>,
}

#[odra::module]
impl PredictionMarket {
    pub fn init(&mut self) {
        self.yes_votes.set(U512::zero());
        self.no_votes.set(U512::zero());
        self.is_resolved.set(false);
    }

    pub fn place_bet(&mut self, is_yes: bool, amount: U512) {
        let caller = self.env().caller();
        assert!(!self.is_resolved.get_or_default(), "Market already resolved");
        
        if is_yes {
            let current = self.yes_votes.get_or_default();
            self.yes_votes.set(current + amount);
        } else {
            let current = self.no_votes.get_or_default();
            self.no_votes.set(current + amount);
        }

        self.bets.set(&caller, Bet { amount, is_yes });
    }

    pub fn resolve(&mut self, outcome: bool) {
        // In a real dApp, this would be restricted to an oracle/admin
        self.winner.set(outcome);
        self.is_resolved.set(true);
    }

    pub fn get_votes(&self) -> (U512, U512) {
        (self.yes_votes.get_or_default(), self.no_votes.get_or_default())
    }
}

#[cfg(test)]
mod tests {
    use super::PredictionMarket;
    use odra::host::{Deployer, NoArgs};
    use odra::casper_types::U512;

    #[test]
    fn test_prediction_market() {
        let env = odra_test::env();
        let mut market = PredictionMarket::deploy(&env, NoArgs);
        
        market.place_bet(true, U512::from(500));
        market.place_bet(false, U512::from(300));
        
        let (yes, no) = market.get_votes();
        assert_eq!(yes, U512::from(500));
        assert_eq!(no, U512::from(300));
    }
}
