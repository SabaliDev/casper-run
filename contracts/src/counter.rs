use odra::prelude::*;

#[odra::module]
pub struct Counter {
    count: Var<u32>,
}

#[odra::module]
impl Counter {
    pub fn init(&mut self) {
        self.count.set(0);
    }

    pub fn increment(&mut self) {
        let current = self.count.get_or_default();
        self.count.set(current + 1);
    }

    pub fn decrement(&mut self) {
        let current = self.count.get_or_default();
        if current > 0 {
            self.count.set(current - 1);
        }
    }

    pub fn get_count(&self) -> u32 {
        self.count.get_or_default()
    }
}

#[cfg(test)]
mod tests {
    use super::Counter;
    use odra::host::{Deployer, NoArgs};

    #[test]
    fn test_counter() {
        let env = odra_test::env();
        let mut counter = Counter::deploy(&env, NoArgs);
        
        assert_eq!(counter.get_count(), 0);
        counter.increment();
        assert_eq!(counter.get_count(), 1);
        counter.decrement();
        assert_eq!(counter.get_count(), 0);
    }
}
