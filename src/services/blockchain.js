// MOCK ledger. Replace both bodies with ethers.js calls to your Hardhat-deployed contract.
// const contract = new ethers.Contract(ADDRESS, ABI, signerOrProvider);
const KEY = 'cv_chain';
const read = () => JSON.parse(localStorage.getItem(KEY) || '{}');

export async function storeHash(hash, certId) {
  // await (await contract.storeHash(certId, '0x' + hash)).wait();
  localStorage.setItem(KEY, JSON.stringify({ ...read(), [certId]: hash }));
}
export async function getHash(certId) {
  // return (await contract.getHash(certId)).slice(2);
  return read()[certId] ?? null;
}
