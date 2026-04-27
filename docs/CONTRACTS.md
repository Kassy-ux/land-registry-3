# Smart Contracts Documentation

## Overview

ArdhiLink uses three main smart contracts deployed on Ethereum Sepolia testnet to manage land registration, ownership, and verification.

## Contract Addresses (Sepolia)

```
LandRegistry:  0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3
Ownership:     0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72
Verification:  0x1123194a6785E78a5d3Dc2FA8772214172a846D6
```

View on Etherscan:
- [LandRegistry Contract](https://sepolia.etherscan.io/address/0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3)
- [Ownership Contract](https://sepolia.etherscan.io/address/0x002f17B92Cb30Bc7e324A4F82e226e5b99c55C72)
- [Verification Contract](https://sepolia.etherscan.io/address/0x1123194a6785E78a5d3Dc2FA8772214172a846D6)

---

## 1. LandRegistry.sol

**Purpose**: Core contract for registering land parcels on the blockchain.

### State Variables

```solidity
struct LandParcel {
    string titleNumber;
    address initialOwner;
    bool exists;
}

mapping(string => LandParcel) public parcels;
```

### Functions

#### registerLand

```solidity
function registerLand(
    string memory _titleNumber,
    address _owner
) public returns (bool)
```

Registers a new land parcel on the blockchain.

**Parameters**:
- `_titleNumber`: Unique identifier (e.g., "LR/2024/001")
- `_owner`: Ethereum address of initial owner

**Returns**: `true` on success

**Events**: Emits `LandRegistered(titleNumber, owner)`

**Requirements**:
- Title number must not already exist
- Owner address must be valid (not zero address)

**Example Usage**:
```javascript
const tx = await landRegistry.registerLand(
  "LR/2024/001",
  "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
);
await tx.wait();
```

#### getLandDetails

```solidity
function getLandDetails(
    string memory _titleNumber
) public view returns (
    string memory titleNumber,
    address initialOwner,
    bool exists
)
```

Retrieves land parcel details from blockchain.

**Parameters**:
- `_titleNumber`: Title number to query

**Returns**: Struct with title number, initial owner, existence flag

**Example Usage**:
```javascript
const details = await landRegistry.getLandDetails("LR/2024/001");
console.log(details.titleNumber); // "LR/2024/001"
console.log(details.initialOwner); // "0x742d..."
console.log(details.exists); // true
```

---

## 2. Ownership.sol

**Purpose**: Manages current ownership and transfer history for land parcels.

### State Variables

```solidity
struct OwnershipRecord {
    address currentOwner;
    address[] previousOwners;
    uint256 lastTransferDate;
}

mapping(string => OwnershipRecord) public ownership;
address public contractOwner;
```

### Modifiers

```solidity
modifier onlyOwner() {
    require(msg.sender == contractOwner, "Not the contract owner");
    _;
}

modifier onlyCurrentOwner(string memory _titleNumber) {
    require(
        msg.sender == ownership[_titleNumber].currentOwner,
        "Not the current owner"
    );
    _;
}
```

### Functions

#### setOwner

```solidity
function setOwner(
    string memory _titleNumber,
    address _owner
) public onlyOwner
```

Sets the initial owner of a land parcel (admin function).

**Parameters**:
- `_titleNumber`: Title number of the parcel
- `_owner`: Address to set as owner

**Access**: Only contract owner (backend wallet)

**Example Usage**:
```javascript
const tx = await ownership.setOwner(
  "LR/2024/001",
  "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
);
await tx.wait();
```

#### transferOwnership

```solidity
function transferOwnership(
    string memory _titleNumber,
    address _newOwner
) public onlyOwner
```

Transfers ownership of a land parcel to a new owner.

**Parameters**:
- `_titleNumber`: Title number of the parcel
- `_newOwner`: Address of new owner

**Access**: Only contract owner (backend wallet)

**Events**: Emits `OwnershipTransferred(titleNumber, previousOwner, newOwner, timestamp)`

**Example Usage**:
```javascript
const tx = await ownership.transferOwnership(
  "LR/2024/001",
  "0x8B3c7F9a2e1d5C4b6A9E0F2d1C8A7B5E3D4F1A2B"
);
await tx.wait();
```

#### getCurrentOwner

```solidity
function getCurrentOwner(
    string memory _titleNumber
) public view returns (address)
```

Gets the current owner of a land parcel.

**Returns**: Current owner address

**Example Usage**:
```javascript
const owner = await ownership.getCurrentOwner("LR/2024/001");
console.log(owner); // "0x742d..."
```

#### getTransferHistory

```solidity
function getTransferHistory(
    string memory _titleNumber
) public view returns (address[] memory)
```

Gets the complete history of previous owners.

**Returns**: Array of previous owner addresses

**Example Usage**:
```javascript
const history = await ownership.getTransferHistory("LR/2024/001");
console.log(history); // ["0x123...", "0x456..."]
```

---

## 3. Verification.sol

**Purpose**: Provides public verification interface for land ownership.

### State Variables

```solidity
address public ownershipContractAddress;
```

### Constructor

```solidity
constructor(address _ownershipContract)
```

Initializes with reference to Ownership contract.

### Functions

#### verifyOwnership

```solidity
function verifyOwnership(
    string memory _titleNumber,
    address _claimedOwner
) public view returns (bool)
```

Verifies if an address is the current owner of a parcel.

**Parameters**:
- `_titleNumber`: Title number to verify
- `_claimedOwner`: Address claiming ownership

**Returns**: `true` if address is current owner, `false` otherwise

**Example Usage**:
```javascript
const isOwner = await verification.verifyOwnership(
  "LR/2024/001",
  "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
);
console.log(isOwner); // true or false
```

#### getLandInfo

```solidity
function getLandInfo(
    string memory _titleNumber
) public view returns (
    address currentOwner,
    uint256 transferCount
)
```

Gets public land information.

**Parameters**:
- `_titleNumber`: Title number to query

**Returns**: 
- `currentOwner`: Current owner address
- `transferCount`: Number of times ownership changed

**Example Usage**:
```javascript
const info = await verification.getLandInfo("LR/2024/001");
console.log(info.currentOwner); // "0x742d..."
console.log(info.transferCount); // 3
```

---

## Gas Costs

Estimated gas costs on Sepolia:

| Operation | Gas Used | ETH Cost (at 2 Gwei) |
|-----------|----------|----------------------|
| Register Land | ~150,000 | ~0.0003 ETH |
| Set Owner | ~80,000 | ~0.00016 ETH |
| Transfer Ownership | ~120,000 | ~0.00024 ETH |
| Verify Ownership | ~30,000 (read) | Free |
| Get Land Info | ~25,000 (read) | Free |

**Note**: Read operations (view functions) are free as they don't modify state.

---

## Events

### LandRegistry Events

```solidity
event LandRegistered(
    string indexed titleNumber,
    address indexed owner,
    uint256 timestamp
);
```

### Ownership Events

```solidity
event OwnershipTransferred(
    string indexed titleNumber,
    address indexed previousOwner,
    address indexed newOwner,
    uint256 timestamp
);
```

### Listening to Events

```javascript
// Listen for land registrations
landRegistry.on("LandRegistered", (titleNumber, owner, timestamp) => {
  console.log(`Land ${titleNumber} registered to ${owner}`);
});

// Listen for transfers
ownership.on("OwnershipTransferred", (titleNumber, prevOwner, newOwner) => {
  console.log(`${titleNumber} transferred from ${prevOwner} to ${newOwner}`);
});
```

---

## Security Features

### Access Control

1. **Contract Owner**: Backend wallet is the only address that can:
   - Register new land parcels
   - Set initial owners
   - Transfer ownership

2. **Read-Only Public Access**: Anyone can:
   - Verify ownership
   - View land information
   - Check transfer history

### Data Validation

- Title numbers must be unique
- Owner addresses must be valid (non-zero)
- Previous owners are preserved in immutable history

### Audit Trail

Every ownership change:
- Emits an event with timestamp
- Records previous owner in history array
- Updates last transfer date

---

## Contract Interaction (Backend)

The backend interacts with contracts through `blockchainService.ts`:

```typescript
import { ethers } from 'ethers'
import LandRegistryABI from '../abis/LandRegistry.json'
import OwnershipABI from '../abis/Ownership.json'
import VerificationABI from '../abis/Verification.json'

// Initialize provider
const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL)

// Initialize wallet
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider)

// Initialize contracts
export const landRegistry = new ethers.Contract(
  process.env.LAND_REGISTRY_ADDRESS!,
  LandRegistryABI.abi,
  wallet
)

export const ownershipContract = new ethers.Contract(
  process.env.OWNERSHIP_ADDRESS!,
  OwnershipABI.abi,
  wallet
)

export const verificationContract = new ethers.Contract(
  process.env.VERIFICATION_ADDRESS!,
  VerificationABI.abi,
  provider
)
```

### Example: Register Land

```typescript
async function registerLandOnBlockchain(
  titleNumber: string,
  ownerAddress: string
) {
  try {
    // Register on LandRegistry
    const tx1 = await landRegistry.registerLand(titleNumber, ownerAddress)
    await tx1.wait()

    // Set owner on Ownership contract
    const tx2 = await ownershipContract.setOwner(titleNumber, ownerAddress)
    await tx2.wait()

    console.log(`Land ${titleNumber} registered successfully`)
  } catch (error) {
    console.error('Blockchain registration failed:', error)
    throw error
  }
}
```

### Example: Transfer Ownership

```typescript
async function transferLandOnBlockchain(
  titleNumber: string,
  newOwnerAddress: string
) {
  try {
    const tx = await ownershipContract.transferOwnership(
      titleNumber,
      newOwnerAddress
    )
    const receipt = await tx.wait()

    return receipt.hash
  } catch (error) {
    console.error('Blockchain transfer failed:', error)
    throw error
  }
}
```

---

## Testing Contracts

Run tests with Hardhat:

```bash
cd contracts
npx hardhat test
```

Example test:

```typescript
import { expect } from 'chai'
import { ethers } from 'hardhat'

describe('LandRegistry', function () {
  it('Should register a new land parcel', async function () {
    const [owner, addr1] = await ethers.getSigners()
    
    const LandRegistry = await ethers.getContractFactory('LandRegistry')
    const registry = await LandRegistry.deploy()
    
    await registry.registerLand('LR/2024/001', addr1.address)
    
    const details = await registry.getLandDetails('LR/2024/001')
    expect(details.titleNumber).to.equal('LR/2024/001')
    expect(details.initialOwner).to.equal(addr1.address)
    expect(details.exists).to.be.true
  })
})
```

---

## Deployment

### Deploy to Sepolia

```bash
cd contracts
npx hardhat run scripts/deploy.ts --network sepolia
```

### Verify on Etherscan

```bash
npx hardhat verify --network sepolia \
  0x7F5c027Ff6747d6a127861Df9108F5ee2f392da3 \
  "Constructor args if any"
```

---

## Upgrading Contracts

**Important**: These contracts are **not upgradeable**. To update:

1. Deploy new contract versions
2. Update contract addresses in `.env`
3. Redeploy backend and frontend
4. Migrate data if needed

For production, consider:
- Using OpenZeppelin's upgradeable contracts
- Implementing proxy pattern
- Planning migration strategy

---

## Mainnet Considerations

Before deploying to Ethereum mainnet:

1. **Audit**: Get contracts audited by security firm
2. **Gas Optimization**: Optimize for lower gas costs
3. **Access Control**: Implement multi-sig for contract ownership
4. **Upgradeability**: Consider proxy pattern
5. **Insurance**: Consider smart contract insurance
6. **Testing**: Extensive testing on testnets
7. **Documentation**: Complete technical documentation
8. **Legal**: Ensure compliance with regulations

---

## Resources

- [Solidity Documentation](https://docs.soliditylang.org/)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [Hardhat Documentation](https://hardhat.org/docs)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Ethereum Sepolia Faucet](https://sepoliafaucet.com/)
