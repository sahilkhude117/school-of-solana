import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { HelloSolana } from "../target/types/hello_solana";

describe("hello-solana", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.helloSolana as Program<HelloSolana>;

  const signer = anchor.web3.Keypair.generate();
  const data_account = anchor.web3.Keypair.generate();

  it("Is initialized!", async () => {

    program.provider.connection.confirmTransaction(await program.provider.connection.requestAirdrop(signer.publicKey, 1*anchor.web3.LAMPORTS_PER_SOL), 'finalized')
    // Add your test here.
    const tx = await program.methods.initialize("sdf").accounts({
      signer: signer.publicKey,
      data_account: data_account.publicKey
    }).signers([signer, data_account]).rpc();
    console.log("Your transaction signature", tx);
  });
});
