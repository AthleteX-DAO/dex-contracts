#!/bin/bash

# Fix uint224(-1) → type(uint224).max
find contracts -name "*.sol" -exec sed -i '' 's/uint224(-1)/type(uint224).max/g' {} \;

# Fix msg.sender.transfer → payable(msg.sender).transfer
sed -i '' 's/msg\.sender\.transfer(/payable(msg.sender).transfer(/g' contracts/athletex-lib/test/TransferHelperTest.sol

echo "✓ Fixed remaining errors"
