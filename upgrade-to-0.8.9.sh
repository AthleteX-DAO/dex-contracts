#!/bin/bash

# Upgrade all contracts to Solidity 0.8.9

echo "Upgrading all Solidity contracts to 0.8.9..."

# Update all pragma statements
find contracts -name "*.sol" -exec sed -i '' 's/pragma solidity [^;]*;/pragma solidity 0.8.9;/g' {} \;

echo "✓ Updated pragma statements"

# Fix type(uint).max → type(uint256).max
find contracts -name "*.sol" -exec sed -i '' 's/type(uint)\.max/type(uint256).max/g' {} \;

echo "✓ Fixed type(uint).max references"

# Fix uint(-1) → type(uint256).max
find contracts -name "*.sol" -exec sed -i '' 's/uint256(-1)/type(uint256).max/g' {} \;
find contracts -name "*.sol" -exec sed -i '' 's/uint(-1)/type(uint256).max/g' {} \;
find contracts -name "*.sol" -exec sed -i '' 's/uint144(-1)/type(uint144).max/g' {} \;

echo "✓ Fixed integer overflow literals"

echo "Done! All files upgraded to Solidity 0.8.9"
echo "Review the changes and compile with: npx hardhat compile"
