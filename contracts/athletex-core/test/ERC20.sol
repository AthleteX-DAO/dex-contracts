pragma solidity 0.8.9;

import '../AthleteXERC20.sol';

contract ERC20 is AthleteXERC20 {
    constructor(uint _totalSupply) public {
        _mint(msg.sender, _totalSupply);
    }
}
