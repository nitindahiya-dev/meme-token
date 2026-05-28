"use client";

import { useEffect, useState } from "react";
import { BrowserProvider } from "ethers";

export default function Home() {

  const [wallet,setWallet]=useState("");
  const [network,setNetwork]=useState("");
  const [walletType,setWalletType]=useState("");
  const [showModal,setShowModal]=useState(false);

  async function connectMetaMask(){

    try{

      const providers =
        (window as any).ethereum?.providers;

      let metamask;

      if(providers){

        metamask = providers.find(
          (p:any)=>p.isMetaMask
        );

      }else if(
        (window as any).ethereum?.isMetaMask
      ){

        metamask =
          (window as any).ethereum;
      }

      if(!metamask){
        alert("MetaMask not installed");
        return;
      }

      const provider =
        new BrowserProvider(metamask);

      const accounts =
        await provider.send(
          "eth_requestAccounts",
          []
        );

      const net =
        await provider.getNetwork();

      setWallet(accounts[0]);
      setNetwork(net.name);
      setWalletType("MetaMask");

      setShowModal(false);

    }catch(err){
      console.log(err);
    }
  }

  async function connectPhantom(){

    try{

      const providers =
        (window as any).ethereum?.providers;

      let phantom;

      if(providers){

        phantom = providers.find(
          (p:any)=>p.isPhantom
        );

      }else if(
        (window as any).phantom?.ethereum
      ){

        phantom =
          (window as any).phantom.ethereum;
      }

      if(!phantom){
        alert("Phantom not installed");
        return;
      }

      const provider =
        new BrowserProvider(phantom);

      const accounts =
        await provider.send(
          "eth_requestAccounts",
          []
        );

      const net =
        await provider.getNetwork();

      setWallet(accounts[0]);
      setNetwork(net.name);
      setWalletType("Phantom");

      setShowModal(false);

    }catch(err){
      console.log(err);
    }
  }

  async function autoReconnect(){

    try{

      const providers =
        (window as any).ethereum?.providers;

      let providerSource;

      if(providers){

        providerSource = providers.find(
          (p:any)=>p.isMetaMask
        );

      }else{

        providerSource =
          (window as any).ethereum;
      }

      if(!providerSource) return;

      const provider =
        new BrowserProvider(
          providerSource
        );

      const accounts =
        await provider.send(
          "eth_accounts",
          []
        );

      if(accounts.length){

        const net =
          await provider.getNetwork();

        setWallet(accounts[0]);
        setNetwork(net.name);
        setWalletType("MetaMask");
      }

    }catch(err){
      console.log(err);
    }
  }

  useEffect(()=>{

    autoReconnect();

  },[]);

  function disconnect(){

    setWallet("");
    setNetwork("");
    setWalletType("");
  }

  const shortWallet =
    wallet &&
    `${wallet.slice(0,6)}...${wallet.slice(-4)}`;

  return(

    <main className="min-h-screen bg-black text-white flex justify-center items-center p-10">

      <div className="w-full max-w-4xl bg-zinc-900 rounded-3xl p-10 shadow-2xl">

        <h1 className="text-6xl font-bold text-yellow-400 text-center">
          DogeMoon
        </h1>

        <p className="text-center text-zinc-400 mb-10">
          ERC20 Meme Token Dashboard
        </p>

        <div className="space-y-5">

          <Card
            title="Token Name"
            value="DogeMoon"
          />

          <Card
            title="Symbol"
            value="DMOON"
          />

          <Card
            title="Total Supply"
            value="1,000,000 DMOON"
          />

          <Card
            title="Contract Address"
            value="0x665B5D2BaFF6853C4428641d1765C20C218bd960"
          />

          {!wallet ? (

            <button
              onClick={()=>setShowModal(true)}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 rounded-xl transition"
            >
              Connect Wallet
            </button>

          ):(
            <>

              <div className="bg-green-700 rounded-xl p-6">

                <p>
                  <strong>Status:</strong>
                  {" "}Connected
                </p>

                <p>
                  <strong>Wallet:</strong>
                  {" "}{shortWallet}
                </p>

                <p>
                  <strong>Provider:</strong>
                  {" "}{walletType}
                </p>

                <p>
                  <strong>Network:</strong>
                  {" "}{network}
                </p>

              </div>

              <button
                onClick={disconnect}
                className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl"
              >
                Disconnect UI
              </button>

            </>
          )}

        </div>

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/80 flex justify-center items-center">

          <div className="bg-zinc-900 rounded-2xl p-8 w-[420px]">

            <h2 className="text-3xl font-bold mb-6">
              Choose Wallet
            </h2>

            <button
              onClick={connectMetaMask}
              className="w-full bg-zinc-800 hover:bg-zinc-700 p-5 rounded-xl mb-4 text-left"
            >
              🦊 MetaMask
            </button>

            <button
              onClick={connectPhantom}
              className="w-full bg-zinc-800 hover:bg-zinc-700 p-5 rounded-xl text-left"
            >
              👻 Phantom
            </button>

            <button
              onClick={()=>
                setShowModal(false)
              }
              className="mt-6 text-zinc-400"
            >
              Cancel
            </button>

          </div>

        </div>

      )}

    </main>
  );
}

function Card({
  title,
  value
}:{
  title:string;
  value:string;
}){

  return(

    <div className="bg-zinc-800 rounded-xl p-5">

      <h2 className="font-bold mb-2">
        {title}
      </h2>

      <p className="break-all">
        {value}
      </p>

    </div>

  );
}