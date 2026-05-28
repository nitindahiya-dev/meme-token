// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract DogeMoon is ERC20 {

    constructor() ERC20("DogeMoon", "DMOON") {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

}