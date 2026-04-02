// SPDX-License-Identifier: GPL-3.0-or-later

pragma solidity 0.8.9;

import '../libraries/Babylonian.sol';

contract BabylonianTest {
    function sqrt(uint256 num) external pure returns (uint256) {
        return Babylonian.sqrt(num);
    }
}
