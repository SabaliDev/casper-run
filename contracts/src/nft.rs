use odra::prelude::*;
use odra::casper_types::U512;

#[odra::module]
pub struct SimpleNFT {
    name: Var<String>,
    symbol: Var<String>,
    balances: Mapping<Address, u32>,
    owners: Mapping<u32, Address>,
    total_supply: Var<u32>,
}

#[odra::module]
impl SimpleNFT {
    pub fn init(&mut self, name: String, symbol: String) {
        self.name.set(name);
        self.symbol.set(symbol);
        self.total_supply.set(0);
    }

    pub fn mint(&mut self, to: Address) -> u32 {
        let token_id = self.total_supply.get_or_default();
        self.owners.set(&token_id, to);
        
        let balance = self.balances.get_or_default(&to);
        self.balances.set(&to, balance + 1);
        
        self.total_supply.set(token_id + 1);
        token_id
    }

    pub fn owner_of(&self, token_id: u32) -> Option<Address> {
        self.owners.get(&token_id)
    }

    pub fn get_name(&self) -> String {
        self.name.get_or_default()
    }

    pub fn get_symbol(&self) -> String {
        self.symbol.get_or_default()
    }
}

#[cfg(test)]
mod tests {
    use super::SimpleNFT;
    use odra::host::{Deployer};

    #[test]
    fn test_nft_minting() {
        let env = odra_test::env();
        // Simple deployment and minting test would go here
    }
}
