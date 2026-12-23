# CertVerify (front end only)
## Run
    npm install
    npm run dev
Camera scanning needs localhost or HTTPS. Reset demo data by clearing site localStorage.

## Demo
- Student: 239x1a0542@gmail.com / 03012006
- Institution: G Pullareddy College / 123765 / gprec123
- CERT-1001 + "bvgowtham" is VALID; CERT-1002 + "bvgowtham k" is TAMPERED; anything else is INVALID.

## Structure
pages (one file per module in pages/student and pages/institution), components, services (api, blockchain, mockData), utils (hash, qr, certificate), context.

## Integration
Backend (`services/api.js`): replace loginStudent, loginInstitution, registerStudent, getStudents, getCertificates,
issueCertificates, verifyCertificate, getTickets, createTicket, updateTicket, getContacts. Keep signatures and return shapes.

Ethereum (`services/blockchain.js`): `npm i ethers`, deploy with Hardhat, then
1. Provider: `new ethers.BrowserProvider(window.ethereum)`, signer for writes (public reads can use `JsonRpcProvider`).
2. Add the contract address and ABI, e.g. `["function storeHash(string id, bytes32 hash)", "function getHash(string id) view returns (bytes32)"]`.
3. Implement `storeHash(hash, certId)` and `getHash(certId)` as in the comments. Return null for a zero hash. Restrict storeHash to the institution's wallet in the contract.

## Before production
Mock auth and route guards are not secure. The server must authenticate, authorise, hash passwords (date of birth is a weak password) and limit public verification attempts.
