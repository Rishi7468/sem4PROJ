// Simulate blockchain functionality for Digital Tourist ID
export interface BlockchainTransaction {
  id: string
  timestamp: Date
  touristId: string
  action: "create" | "verify" | "update"
  hash: string
  previousHash: string
  data: any
}

export interface DigitalTouristId {
  id: string
  touristName: string
  nationality: string
  passportNumber: string
  emergencyContact: string
  issueDate: Date
  expiryDate: Date
  blockchainHash: string
  qrCode: string
  verified: boolean
  photo?: string
}

class BlockchainSimulator {
  private chain: BlockchainTransaction[] = []
  private difficulty = 2

  constructor() {
    // Create genesis block
    this.chain.push(this.createGenesisBlock())
  }

  private createGenesisBlock(): BlockchainTransaction {
    return {
      id: "genesis",
      timestamp: new Date(),
      touristId: "genesis",
      action: "create",
      hash: "0000000000000000000000000000000000000000000000000000000000000000",
      previousHash: "",
      data: { message: "SafeYatra Genesis Block" },
    }
  }

  private calculateHash(transaction: Omit<BlockchainTransaction, "hash">): string {
    const data = JSON.stringify(transaction)
    // Simple hash simulation (in real blockchain, this would be SHA-256)
    let hash = 0
    for (let i = 0; i < data.length; i++) {
      const char = data.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16).padStart(8, "0")
  }

  private mineBlock(transaction: Omit<BlockchainTransaction, "hash">): string {
    let nonce = 0
    let hash = ""

    do {
      nonce++
      const blockData = { ...transaction, nonce }
      hash = this.calculateHash(blockData)
    } while (!hash.startsWith("0".repeat(this.difficulty)))

    return hash
  }

  addTransaction(touristId: string, action: "create" | "verify" | "update", data: any): BlockchainTransaction {
    const previousBlock = this.chain[this.chain.length - 1]
    const transaction: Omit<BlockchainTransaction, "hash"> = {
      id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
      touristId,
      action,
      previousHash: previousBlock.hash,
      data,
    }

    const hash = this.mineBlock(transaction)
    const newTransaction: BlockchainTransaction = { ...transaction, hash }

    this.chain.push(newTransaction)
    return newTransaction
  }

  verifyChain(): boolean {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i]
      const previousBlock = this.chain[i - 1]

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false
      }

      const recalculatedHash = this.calculateHash({
        id: currentBlock.id,
        timestamp: currentBlock.timestamp,
        touristId: currentBlock.touristId,
        action: currentBlock.action,
        previousHash: currentBlock.previousHash,
        data: currentBlock.data,
      })

      if (currentBlock.hash !== recalculatedHash) {
        return false
      }
    }
    return true
  }

  getTransactionHistory(touristId: string): BlockchainTransaction[] {
    return this.chain.filter((transaction) => transaction.touristId === touristId)
  }

  getChainInfo() {
    return {
      totalBlocks: this.chain.length,
      isValid: this.verifyChain(),
      lastBlock: this.chain[this.chain.length - 1],
    }
  }
}

// Global blockchain instance
export const blockchain = new BlockchainSimulator()

// Generate QR Code data (simplified)
export function generateQRCode(digitalId: DigitalTouristId): string {
  const qrData = {
    id: digitalId.id,
    name: digitalId.touristName,
    nationality: digitalId.nationality,
    hash: digitalId.blockchainHash,
    verified: digitalId.verified,
    issueDate: digitalId.issueDate.toISOString(),
  }

  // In a real implementation, this would generate an actual QR code
  // For simulation, we'll create a data URL that represents the QR code
  return `data:text/plain;base64,${btoa(JSON.stringify(qrData))}`
}

// Create Digital Tourist ID
export function createDigitalTouristId(formData: {
  touristName: string
  nationality: string
  passportNumber: string
  emergencyContact: string
  photo?: string
}): DigitalTouristId {
  const id = `DID_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const issueDate = new Date()
  const expiryDate = new Date(issueDate.getTime() + 365 * 24 * 60 * 60 * 1000) // 1 year

  // Add to blockchain
  const transaction = blockchain.addTransaction(id, "create", {
    touristName: formData.touristName,
    nationality: formData.nationality,
    passportNumber: formData.passportNumber,
    emergencyContact: formData.emergencyContact,
    issueDate: issueDate.toISOString(),
  })

  const digitalId: DigitalTouristId = {
    id,
    touristName: formData.touristName,
    nationality: formData.nationality,
    passportNumber: formData.passportNumber,
    emergencyContact: formData.emergencyContact,
    issueDate,
    expiryDate,
    blockchainHash: transaction.hash,
    qrCode: "",
    verified: true,
    photo: formData.photo,
  }

  // Generate QR code
  digitalId.qrCode = generateQRCode(digitalId)

  return digitalId
}

// Verify Digital Tourist ID
export function verifyDigitalTouristId(id: string): { valid: boolean; digitalId?: DigitalTouristId } {
  const transactions = blockchain.getTransactionHistory(id)

  if (transactions.length === 0) {
    return { valid: false }
  }

  const createTransaction = transactions.find((tx) => tx.action === "create")
  if (!createTransaction) {
    return { valid: false }
  }

  // Reconstruct digital ID from blockchain data
  const digitalId: DigitalTouristId = {
    id,
    touristName: createTransaction.data.touristName,
    nationality: createTransaction.data.nationality,
    passportNumber: createTransaction.data.passportNumber,
    emergencyContact: createTransaction.data.emergencyContact,
    issueDate: new Date(createTransaction.data.issueDate),
    expiryDate: new Date(new Date(createTransaction.data.issueDate).getTime() + 365 * 24 * 60 * 60 * 1000),
    blockchainHash: createTransaction.hash,
    qrCode: "",
    verified: true,
  }

  digitalId.qrCode = generateQRCode(digitalId)

  return { valid: true, digitalId }
}
