// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Counter {
    uint256 public count;

    function increment() public {
        count = count +1;
    }
    function decrement() public {
        count = count -1;
    }
    
    function setCount(uint256 newCount) public {
        count = newCount;
        
    }

    function reset() public {
        count = 0;
}
}