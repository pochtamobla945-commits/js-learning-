// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Counter {
    uint256 public count;
    address public owner;
    
    constructor() {
        owner = msg.sender;
    }
    mapping(address => uint256) public balances;
    event Deposited(address indexed user, uint256 amount);
    function deposit(uint256 amount) public {
        balances[msg.sender] = balances[msg.sender] + amount;
        emit Deposited(msg.sender, amount);
    }

    function increment() public {
        count = count +1;
    }

    function reset() public {
        require(msg.sender == owner, "Only owner");
        count = 0;
}

    function withdraw(uint256 amount) public {
        require(balances[msg.sender] >= amount, "Not enough balance");
        balances[msg.sender] = balances[msg.sender] - amount;
}
    function getMybalance() public view returns (uint256) {
        return balances[msg.sender];
}
    event Withdraw(address indexed user, uint256 amount);
        emit Withdraw(msg.sender, amount);
}
}