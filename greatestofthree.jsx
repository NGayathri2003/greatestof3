import { useState } from 'react';

const GreatestOfThree = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [num3, setNum3] = useState('');
  const [result, setResult] = useState('Enter three numbers and click the button!');
  const [isError, setIsError] = useState(false);

  const findGreatest = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    const n3 = parseFloat(num3);

    // Validation
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      setResult('❌ Please enter valid numbers in all fields!');
      setIsError(true);
      return;
    }

    setIsError(false);

    // Find greatest using Math.max
    const greatest = Math.max(n1, n2, n3);

    // Alternative methods:
    // Method 1: Using if-else
    // let greatest;
    // if (n1 >= n2 && n1 >= n3) {
    //   greatest = n1;
    // } else if (n2 >= n1 && n2 >= n3) {
    //   greatest = n2;
    // } else {
    //   greatest = n3;
    // }

    // Method 2: Using ternary operator
    // const greatest = (n1 >= n2) ? (n1 >= n3 ? n1 : n3) : (n2 >= n3 ? n2 : n3);

    setResult(`✨ The greatest number is: ${greatest}`);
  };

  const clearInputs = () => {
    setNum1('');
    setNum2('');
    setNum3('');
    setResult('Enter three numbers and click the button!');
    setIsError(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      findGreatest();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-green-100 to-yellow-100 flex items-center justify-center p-5">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border border-white/30 w-full max-w-md animate-fade-in">
        <h1 className="text-3xl font-bold text-green-800 text-center mb-8">
          🌸 Greatest of 3 Numbers 🌸
        </h1>

        <div className="space-y-5">
          <div>
            <label className="block text-green-700 font-medium text-lg mb-2">
              First Number:
            </label>
            <input
              type="number"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter first number"
              className="w-full p-4 border-2 border-green-300 rounded-xl text-lg bg-green-50 text-green-800 focus:border-blue-300 focus:bg-blue-50 focus:outline-none transition-all duration-300 focus:-translate-y-1 focus:shadow-lg"
            />
          </div>

          <div>
            <label className="block text-green-700 font-medium text-lg mb-2">
              Second Number:
            </label>
            <input
              type="number"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter second number"
              className="w-full p-4 border-2 border-green-300 rounded-xl text-lg bg-green-50 text-green-800 focus:border-blue-300 focus:bg-blue-50 focus:outline-none transition-all duration-300 focus:-translate-y-1 focus:shadow-lg"
            />
          </div>

          <div>
            <label className="block text-green-700 font-medium text-lg mb-2">
              Third Number:
            </label>
            <input
              type="number"
              value={num3}
              onChange={(e) => setNum3(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter third number"
              className="w-full p-4 border-2 border-green-300 rounded-xl text-lg bg-green-50 text-green-800 focus:border-blue-300 focus:bg-blue-50 focus:outline-none transition-all duration-300 focus:-translate-y-1 focus:shadow-lg"
            />
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={findGreatest}
              className="flex-1 py-4 bg-gradient-to-r from-green-300 to-blue-300 text-green-800 text-xl font-semibold rounded-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border-none cursor-pointer"
            >
              Find Greatest
            </button>
            <button
              onClick={clearInputs}
              className="px-6 py-4 bg-gradient-to-r from-pink-300 to-purple-300 text-purple-800 text-xl font-semibold rounded-xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 border-none cursor-pointer"
            >
              Clear
            </button>
          </div>

          <div
            className={`mt-6 p-5 rounded-xl text-center text-xl font-semibold min-h-16 flex items-center justify-center transition-all duration-300 backdrop-blur-sm border-2 ${
              isError
                ? 'bg-gradient-to-r from-red-200/50 to-pink-200/50 text-red-800 border-red-300'
                : 'bg-gradient-to-r from-green-200/30 to-blue-200/30 text-green-800 border-green-300'
            }`}
          >
            {result}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default GreatestOfThree;