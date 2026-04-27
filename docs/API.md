# API Documentation

## Overview

The ArdhiLink API is a RESTful service that manages land registration, ownership transfers, and blockchain integration.

**Base URL**: `http://localhost:3001/api` (development)

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### Getting a Token

Login to receive a JWT token:

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com",
    "role": "landowner",
    "walletAddress": "0x..."
  }
}
```

## Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
```

**Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123",
  "walletAddress": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
}
```

**Response**: `201 Created`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

#### Login
```http
POST /api/auth/login
```

**Body**:
```json
{
  "email": "john@example.com",
  "password": "secure123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "landowner",
  "walletAddress": "0x..."
}
```

---

### Land Parcels

#### Get User's Parcels
```http
GET /api/parcels
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
[
  {
    "id": 1,
    "titleNumber": "LR/2024/001",
    "location": "Nairobi, Karen",
    "size": 3.5,
    "status": "approved",
    "createdAt": "2024-01-15T10:30:00Z",
    "ownerships": [
      {
        "user": {
          "name": "John Doe"
        }
      }
    ]
  }
]
```

#### Get All Parcels (Officers Only)
```http
GET /api/parcels/all
Authorization: Bearer <officer_token>
```

**Query Parameters**:
- `status` (optional): Filter by status (pending, approved, rejected)

#### Register New Parcel
```http
POST /api/parcels
Authorization: Bearer <token>
Content-Type: application/json
```

**Body**:
```json
{
  "titleNumber": "LR/2024/002",
  "location": "Nairobi, Westlands",
  "size": 2.5
}
```

**Response**: `201 Created`
```json
{
  "id": 2,
  "titleNumber": "LR/2024/002",
  "location": "Nairobi, Westlands",
  "size": 2.5,
  "status": "pending",
  "createdAt": "2024-01-16T12:00:00Z"
}
```

#### Approve Parcel (Officers Only)
```http
PATCH /api/parcels/:id/approve
Authorization: Bearer <officer_token>
```

**Response**: `200 OK`
```json
{
  "message": "Parcel approved",
  "parcel": { ... }
}
```

#### Reject Parcel (Officers Only)
```http
PATCH /api/parcels/:id/reject
Authorization: Bearer <officer_token>
```

**Response**: `200 OK`
```json
{
  "message": "Parcel rejected"
}
```

---

### Transfers

#### Initiate Transfer
```http
POST /api/transfers/initiate
Authorization: Bearer <token>
Content-Type: application/json
```

**Body**:
```json
{
  "landId": 1,
  "buyerAddress": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb"
}
```

**Response**: `201 Created`
```json
{
  "message": "Transfer completed successfully",
  "transaction": {
    "id": 1,
    "landId": 1,
    "status": "completed",
    "txHash": "0xabc123..."
  }
}
```

#### Get Transfer History
```http
GET /api/transfers/history
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
[
  {
    "id": 1,
    "status": "completed",
    "createdAt": "2024-01-16T14:30:00Z",
    "txHash": "0xabc123...",
    "land": {
      "titleNumber": "LR/2024/001",
      "location": "Nairobi, Karen"
    },
    "seller": {
      "name": "John Doe"
    },
    "buyer": {
      "name": "Jane Smith"
    }
  }
]
```

#### Get Land Transfer History
```http
GET /api/transfers/history/:landId
Authorization: Bearer <token>
```

---

### Documents

#### Upload Document
```http
POST /api/documents/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data**:
- `file`: Document file (PDF, Image, etc.)
- `landId`: Land parcel ID
- `documentType`: Type of document (title_deed, survey_map, etc.)

**Response**: `201 Created`
```json
{
  "id": 1,
  "name": "title_deed.pdf",
  "ipfsHash": "QmX...",
  "documentType": "title_deed",
  "landId": 1
}
```

#### Get Land Documents
```http
GET /api/documents/land/:landId
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
[
  {
    "id": 1,
    "name": "title_deed.pdf",
    "ipfsHash": "QmX...",
    "documentType": "title_deed",
    "uploadedAt": "2024-01-15T11:00:00Z"
  }
]
```

---

### Verification (Public)

#### Verify Parcel
```http
GET /api/verify/:parcelId
```

**No authentication required for public access**

**Parameters**:
- `parcelId`: Can be numeric ID or title number (e.g., "LR/2024/001")

**Response**: `200 OK`

For **approved parcels**:
```json
{
  "parcelId": 1,
  "titleNumber": "LR/2024/001",
  "location": "Nairobi, Karen",
  "size": 3.5,
  "status": "approved",
  "createdAt": "2024-01-15T10:30:00Z",
  "currentOwnerName": "John Doe",
  "currentOwnerWallet": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  "onChain": {
    "titleNumber": "LR/2024/001",
    "currentOwner": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    "transferHistory": []
  },
  "documents": []
}
```

For **non-approved parcels** (public view):
```json
{
  "parcelId": 2,
  "titleNumber": "LR/2024/002",
  "location": null,
  "size": null,
  "status": "pending",
  "createdAt": "2024-01-16T12:00:00Z",
  "currentOwnerName": null,
  "currentOwnerWallet": null,
  "onChain": null,
  "documents": []
}
```

---

### Admin

#### List All Users (Admin Only)
```http
GET /api/admin/users
Authorization: Bearer <admin_token>
```

**Response**: `200 OK`
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "landowner",
    "walletAddress": "0x...",
    "createdAt": "2024-01-10T08:00:00Z"
  }
]
```

#### Create Officer (Admin Only)
```http
POST /api/admin/officers
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Body**:
```json
{
  "name": "Officer Jane",
  "email": "officer@lands.go.ke",
  "password": "secure123"
}
```

#### Update User Role (Admin Only)
```http
PATCH /api/admin/users/:id/role
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Body**:
```json
{
  "role": "officer"
}
```

#### Delete User (Admin Only)
```http
DELETE /api/admin/users/:id
Authorization: Bearer <admin_token>
```

**Response**: `200 OK`
```json
{
  "message": "User deleted"
}
```

---

## Error Responses

All endpoints return consistent error responses:

```json
{
  "error": "Error message describing what went wrong"
}
```

### Common HTTP Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Missing or invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## Rate Limiting

Currently no rate limiting is implemented. For production deployment, consider adding rate limiting middleware.

## CORS

CORS is enabled for all origins in development. Configure appropriately for production.

## Blockchain Integration

The API automatically handles blockchain transactions for:
- Land parcel registration
- Ownership transfers
- Verification records

All blockchain operations are signed by the backend wallet and recorded on Ethereum Sepolia testnet.
