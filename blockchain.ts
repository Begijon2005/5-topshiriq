import * as CryptoJS from 'crypto-js';

/**
 * @class Block
 * @description Blockchain tarmog'idagi bitta blok klassi.
 */
class Block {
    public index: number;
    public timestamp: string;
    public data: any;
    public previousHash: string;
    public hash: string;
    public nonce: number; // Proof-of-Work uchun

    constructor(index: number, timestamp: string, data: any, previousHash: string = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.nonce = 0;
        this.hash = this.calculateHash();
    }

    /**
     * @method calculateHash
     * @description Blok ma'lumotlariga asoslanib SHA-256 hashini hisoblash.
     */
    calculateHash(): string {
        return CryptoJS.SHA256(
            this.index + 
            this.previousHash + 
            this.timestamp + 
            JSON.stringify(this.data) + 
            this.nonce
        ).toString();
    }

    /**
     * @method mineBlock
     * @description Proof-of-Work (Mining) jarayoni.
     * @param difficulty Qiyinchilik darajasi (nechta nol bilan boshlanishi kerak).
     */
    mineBlock(difficulty: number) {
        while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join("0")) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        console.log("BLOCK MINED: " + this.hash);
    }
}

/**
 * @class Blockchain
 * @description Bloklar zanjirini boshqaruvchi klass.
 */
class Blockchain {
    public chain: Block[];
    public difficulty: number;

    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 4; // Mining qiyinchilik darajasi
    }

    /**
     * @method createGenesisBlock
     * @description Blockchain-dagi birinchi (Genesis) blokni yaratish.
     */
    createGenesisBlock(): Block {
        return new Block(0, "2026-04-16", "Genesis Block", "0");
    }

    /**
     * @method getLatestBlock
     * @description Zanjirdagi oxirgi blokni olish.
     */
    getLatestBlock(): Block {
        return this.chain[this.chain.length - 1];
    }

    /**
     * @method addBlock
     * @description Yangi blok qo'shish (Mining bilan).
     */
    addBlock(newBlock: Block) {
        newBlock.previousHash = this.getLatestBlock().hash;
        newBlock.mineBlock(this.difficulty);
        this.chain.push(newBlock);
    }

    /**
     * @method isChainValid
     * @description Blockchain butunligini (integrity) tekshirish.
     */
    isChainValid(): boolean {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            // 1. Joriy blok hashini tekshirish
            if (currentBlock.hash !== currentBlock.calculateHash()) {
                console.log("XATO: Blok hashi o'zgargan! (Blok " + i + ")");
                return false;
            }

            // 2. Oldingi blok bilan bog'lanishni tekshirish
            if (currentBlock.previousHash !== previousBlock.hash) {
                console.log("XATO: Oldingi blok bilan bog'lanish uzilgan! (Blok " + i + ")");
                return false;
            }
        }
        return true;
    }
}

// --- DASTURNI ISHGA TUSHIRISH VA TEST QILISH ---

let zohidCoin = new Blockchain();

console.log("Mining block 1...");
zohidCoin.addBlock(new Block(1, "2026-04-16", { amount: 50, sender: "Ali", receiver: "Vali" }));

console.log("Mining block 2...");
zohidCoin.addBlock(new Block(2, "2026-04-16", { amount: 100, sender: "Sami", receiver: "G'ani" }));

console.log("\n--- BLOCKCHAIN RO'YXATI ---");
console.log(JSON.stringify(zohidCoin.chain, null, 4));

console.log("\nZanjir validatsiyasi: " + (zohidCoin.isChainValid() ? "TO'G'RI" : "BUZILGAN"));

// --- ZANJIRNI BUZIB KO'RAMIZ ---
console.log("\nMa'lumotni o'zgartirib zanjirni buzishga harakat qilinmoqda...");
zohidCoin.chain[1].data = { amount: 5000 }; // Blokdagi ma'lumotni o'zgartirdik
// zohidCoin.chain[1].hash = zohidCoin.chain[1].calculateHash(); // Hatto hashini ham tuzatsak ham zanjir buziladi

console.log("Buzilgandan keyingi validatsiya: " + (zohidCoin.isChainValid() ? "TO'G'RI" : "BUZILGAN"));
