import React, { useState, useCallback, useEffect, useRef} from "react";

function Home() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [charAllowed, setCharAllowed] = useState(true);

  

  // ✅ Function to generate password based on settings
  const GenPass = useCallback(()=> {
   let pass="";
   let chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
   if(numberAllowed){
    chars += "0123456789";
   }
    if(charAllowed){
      chars += "!@#$%^&*_+-";
    }

    for (let i = 1; i < length; i++) {
      const str = Math.floor(Math.random() * chars.length + 1);
      pass += chars.charAt(str);
    }
    
    setPassword(pass);

  }, [length, numberAllowed, charAllowed]);

  const passwordRef = useRef(null);

  // ✅ Regenerate password when length changes
  useEffect(() => {
    GenPass();
  }, [length, numberAllowed, charAllowed]);

  // ✅ Function to copy password to clipboard
  const CopyPassword = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current.select();
  }

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-cover bg-center bg-no-repeat bg-gray-700 p-4">
        <div className="bg-gray-400 p-6 md:p-10 rounded-lg shadow-lg backdrop-blur-md w-full max-w-md">
          <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">
            Password Generator
          </h1>
          <div className="mb-4">
            <label className="block mb-2">Password</label>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-500 p-2 rounded w-full outline-none focus:ring-2 focus:ring-gray-600"
              placeholder="Generate password"
              readOnly
              ref={passwordRef}
            />
            <button
              onClick={CopyPassword}
              className="mt-4 bg-gray-700 text-white p-2 rounded hover:bg-gray-800 w-full font-semibold transition-colors"
            >
              Copy Password
            </button>

            {/* All controls - responsive layout */}
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              {/* Range slider for length */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="range"
                  name="length"
                  min={6}
                  max={20}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  id="length"
                  className="flex-1 sm:w-24 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-gray-700"
                />
                <label
                  htmlFor="length"
                  className="text-sm whitespace-nowrap font-medium"
                >
                  Length: {length}
                </label>
              </div>

              {/* Numbers checkbox */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="numberAllowed"
                  id="numberAllowed"
                  defaultChecked={numberAllowed}
                  onChange={(e) => {
                    setNumberAllowed((prev) => !prev);
                  }}
                  className="w-4 h-4 accent-gray-700 cursor-pointer"
                />
                <label
                  htmlFor="numberAllowed"
                  className="text-sm whitespace-nowrap font-medium"
                >
                  Numbers
                </label>
              </div>

              {/* Characters checkbox */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="charAllowed"
                  id="charAllowed"
                  defaultChecked={charAllowed}
                  onChange={(e) => {
                    setCharAllowed((prev) => !prev);
                  }}
                  className="w-4 h-4 accent-gray-700 cursor-pointer"
                />
                <label
                  htmlFor="charAllowed"
                  className="text-sm whitespace-nowrap font-medium"
                >
                  Characters
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
