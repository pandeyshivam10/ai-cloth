"use client";
import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  Camera,
  Shirt,
  Wand2,
  Upload,
  Link,
  Sparkles,
  Download,
  RefreshCw,
} from "lucide-react";

const NUM_PARTICLES = 20;

// Utility function to generate styles for a single particle
const createParticleStyle = () => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 20}s`,
  animationDuration: `${15 + Math.random() * 10}s`,
});

// Floating particles background component
const FloatingParticles = () => {
  const [particleStyles, setParticleStyles] = useState<React.CSSProperties[]>(
    []
  );
  const [hasMounted, setHasMounted] = useState<boolean>(false);

  useEffect(() => {
    const styles = Array.from({ length: NUM_PARTICLES }).map(
      createParticleStyle
    );
    setParticleStyles(styles);
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return (
      <div className="fixed inset-0 overflow-hidden pointer-events-none" />
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {particleStyles.map((style, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-pulse"
          style={style}
        />
      ))}
    </div>
  );
};

// Custom Loader Component
const Loader: React.FC = () => (
  <div className="relative">
    <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
    <div
      className="absolute inset-0 w-8 h-8 border-4 border-transparent border-r-pink-600 rounded-full animate-spin"
      style={{ animationDelay: "150ms" }}
    ></div>
  </div>
);

// Constants
const MODEL_PLACEHOLDER =
  "https://images.unsplash.com/photo-1725878746053-407492aa4034?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
const PRODUCT_PLACEHOLDER =
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop";
const GENERATED_PLACEHOLDER =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop&crop=face";

interface ImageInputCardProps {
  title: string;
  Icon: React.ComponentType<any>;
  image: string;
  setImage: React.Dispatch<React.SetStateAction<string>>;
  description: string;
  placeholder: string;
}

const ImageInputCard: React.FC<ImageInputCardProps> = ({
  title,
  Icon,
  image,
  setImage,
  description,
  placeholder,
}) => {
  const [url, setUrl] = useState<string>("");
  const [isUrlMode, setIsUrlMode] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLoadImage = (): void => {
    if (
      url &&
      url.trim() &&
      (url.startsWith("http") || url.startsWith("data:image"))
    ) {
      setImage(url.trim());
      setUrl(""); // Reset to empty string, not undefined
    }
  };

  const handleFileUpload = (file: File): void => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        if (typeof result === "string") {
          setImage(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (): void => {
    setIsDragging(false);
  };

  const resetImage = (): void => {
    setImage(placeholder);
  };

  return (
    <div className="group relative overflow-hidden bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/30 transition-all duration-500 hover:shadow-purple-500/20 hover:border-purple-500/30">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg shadow-lg">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">{title}</h2>
              <p className="text-xs text-gray-400">{description}</p>
            </div>
          </div>
          <button
            onClick={resetImage}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-all duration-200"
            title="Reset to default"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Image Display */}
        <div
          className={`relative w-full aspect-[4/5] bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden mb-6 border-2 border-dashed transition-all duration-300 ${
            isDragging
              ? "border-purple-400 bg-purple-500/10"
              : "border-gray-600/50 hover:border-purple-500/50"
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src =
                "https://via.placeholder.com/400x500/1F2937/ffffff?text=Failed+to+Load";
            }}
          />

          {/* Overlay for drag and drop */}
          {isDragging && (
            <div className="absolute inset-0 flex items-center justify-center bg-purple-600/20 backdrop-blur-sm">
              <div className="text-center text-white">
                <Upload className="w-12 h-12 mx-auto mb-2 animate-bounce" />
                <p className="font-medium">Drop image here</p>
              </div>
            </div>
          )}
        </div>

        {/* Mode Toggle */}
        <div className="flex mb-4 bg-gray-800/50 p-1 rounded-lg">
          <button
            onClick={() => setIsUrlMode(true)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
              isUrlMode
                ? "bg-purple-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Link className="w-4 h-4" />
            <span>URL</span>
          </button>
          <button
            onClick={() => setIsUrlMode(false)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
              !isUrlMode
                ? "bg-purple-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Upload</span>
          </button>
        </div>

        {/* Input Section */}
        {isUrlMode ? (
          <div className="flex space-x-2">
            <input
              type="text"
              value={url}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setUrl(e.target.value)
              }
              placeholder="Paste image URL here..."
              className="flex-grow p-3 text-sm bg-gray-800/50 text-white border border-gray-600/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder:text-gray-500"
            />
            <button
              onClick={handleLoadImage}
              disabled={!url || !url.trim()}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-95"
            >
              Load
            </button>
          </div>
        ) : (
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file);
              }}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full p-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-2 border-dashed border-purple-500/50 rounded-lg text-white hover:from-purple-600/30 hover:to-pink-600/30 hover:border-purple-400 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Upload className="w-5 h-5" />
              <span className="font-medium">Choose File or Drag & Drop</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [modelImage, setModelImage] = useState<string>(MODEL_PLACEHOLDER);
  const [productImage, setProductImage] = useState<string>(PRODUCT_PLACEHOLDER);
  const [generatedImage, setGeneratedImage] = useState<string>(
    GENERATED_PLACEHOLDER
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (): Promise<void> => {
    setError(null);
    setIsLoading(true);
    setGeneratedImage(
      "https://via.placeholder.com/400x500/1F2937/ffffff?text=...Generating..."
    );

    // helper: convert URL or data-uri to data-uri (base64). If already data:, return as-is.
    const toDataUrl = async (src: string): Promise<string> => {
      if (!src) throw new Error('Empty image source');
      if (src.startsWith('data:')) return src;

      // Fetch image as blob then convert to data URL
      const res = await fetch(src);
      if (!res.ok) throw new Error('Failed to fetch image: ' + res.status);
      const blob = await res.blob();
      return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string | null;
          if (result) resolve(result);
          else reject(new Error('Failed to convert image to data URL'));
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    };

    try {
      // Ensure both images are data URLs (base64). This supports both upload (data:) and remote URL modes.
      const [modelDataUrl, productDataUrl] = await Promise.all([
        toDataUrl(modelImage),
        toDataUrl(productImage),
      ]);

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          modelImage: modelDataUrl,
          productImage: productDataUrl,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Generation failed');
      }

      setGeneratedImage(data.generatedImage);
    } catch (err) {
      // Provide a helpful message for CORS fetch errors
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes('Failed to fetch') || message.includes('NetworkError')) {
        setError('Failed to fetch remote image (possible CORS issue). Try uploading the image instead.');
      } else {
        setError(message || 'Generation failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [modelImage, productImage]);

  const downloadImage = (): void => {
    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = "ai-tryon-result.jpg";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 text-white relative overflow-hidden">
      <FloatingParticles />

      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1000ms" }}
        />
      </div>

      <div className="relative z-10 p-4 sm:p-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-2xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-4 tracking-tight">
            AI Virtual Try-On Studio
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Transform fashion with cutting-edge AI. Upload images and watch the
            magic happen in seconds.
          </p>
        </header>

        <main className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Input Cards */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageInputCard
                title="Model Input"
                Icon={Camera}
                description="Upload the person's photo"
                image={modelImage}
                setImage={setModelImage}
                placeholder={MODEL_PLACEHOLDER}
              />
              <ImageInputCard
                title="Clothing Item"
                Icon={Shirt}
                description="Upload the clothing product"
                image={productImage}
                setImage={setProductImage}
                placeholder={PRODUCT_PLACEHOLDER}
              />
            </div>

            {/* Generation Section */}
            <div className="space-y-6">
              {/* Generate Button */}
              <div className="bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-gray-700/30">
                <button
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className={`w-full flex items-center justify-center space-x-3 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-2xl transform ${
                    isLoading
                      ? "bg-gray-600/50 cursor-not-allowed text-gray-400"
                      : "bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 hover:from-purple-700 hover:via-pink-700 hover:to-cyan-700 text-white hover:scale-[1.02] active:scale-95 hover:shadow-purple-500/25"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader />
                      <span>Generating Magic...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-6 h-6" />
                      <span>Generate AI Try-On</span>
                    </>
                  )}
                </button>

                {error && (
                  <div className="mt-4 p-3 bg-red-600/20 border border-red-500/50 rounded-lg">
                    <p className="text-red-300 text-sm font-medium text-center">
                      {error}
                    </p>
                  </div>
                )}
              </div>

              {/* Output Card */}
              <div className="bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-gray-700/30">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-green-500 to-cyan-500 rounded-lg shadow-lg">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">
                        AI Generated Result
                      </h2>
                      <p className="text-xs text-gray-400">
                        Your virtual try-on
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={downloadImage}
                    disabled={
                      isLoading ||
                      generatedImage.includes("placeholder") ||
                      generatedImage.includes("Generating")
                    }
                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Download result"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>

                <div className="relative w-full aspect-[4/5] bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border-2 border-gray-600/30">
                  {isLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/95 backdrop-blur-sm z-10">
                      <Loader />
                      <p className="mt-6 text-lg font-medium bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                        Creating your perfect fit...
                      </p>
                      <div className="mt-2 w-48 h-1 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                  )}
                  <img
                    src={generatedImage}
                    alt="AI Generated Try-On Result"
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      isLoading
                        ? "opacity-30 scale-110"
                        : "opacity-100 scale-100"
                    }`}
                    onError={(
                      e: React.SyntheticEvent<HTMLImageElement, Event>
                    ) => {
                      const target = e.currentTarget;
                      target.onerror = null;
                      target.src =
                        "https://via.placeholder.com/400x500/1F2937/ffffff?text=Generation+Failed";
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
