// SPDX-License-Identifire: MIT
pragma solidity ^0.8.20;
contract Bank {
    struct Account {
        uint256 balance;
        uint256 deposits; 
    }
      modifier onlyOwner() {
        require(msg.sender == owner, "OnlyOwner");
        _;
      }
      function reset() public onlyOwner {
        count = 0; 
      }
      mapping(address => Account) public accounts;
      function deposit(uint256 amount) public {
         accounts[msg.sender].balance += amount;
         accounts[msg.sender].deposits += 1;
    }
      function withdraw(uint256 amount) public {
      require(accounts[msg.sender].balance >= amount, "Not enough balance");
      accounts[msg.sender].balance -= amount;
        
      
      }
      
}
    }
