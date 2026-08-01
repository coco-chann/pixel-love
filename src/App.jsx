import { useState, useEffect } from "react";
import MemoryCard from "./components/MemoryCard";
import AddMemoryForm from "./components/AddMemoryForm";
import { motion, AnimatePresence } from "framer-motion";


import heart from "./assets/pixel-heart.png";
import star from "./assets/pixel-star.png";
import cloud from "./assets/pixel-cloud.png";
import sparkle from "./assets/pixel-sparkle.png";
import flower from "./assets/pixel-flower.png";

function App(){

  const initialMemories = [
    {
      id: 1,
      title: "First Date ❤️",
      date: "12 Jan 2025",
      description: "The day everything began."
    },
    {
      id: 2,
      title: "Movie Night 🎬",
      date: "5 Feb 2025",
      description: "Watched Interstellar together."
    }
  ];
  const [showForm, setShowForm] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [memories, setMemories] = useState(function () {
    const saved =  localStorage.getItem("memories");

    if(saved === null) {
      return initialMemories;
    }

    return JSON.parse(saved);
  });
  
  useEffect(() => {
    if (selectedMemory) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedMemory]);

  useEffect(() => {
    if (!selectedMemory) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedMemory(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMemory]);

  useEffect(function () {
    localStorage.setItem(
      "memories",
      JSON.stringify(memories)
    );
  }, [memories]);

  const memoryCards = memories.map(function(memory){
    return (<MemoryCard
              key={memory.id}
              memory={memory}
              onDelete={deleteMemory}
              onSave={editMemory}
              onOpen={setSelectedMemory}
            />);
  });


  //Adds a new memory
  function addMemory(newMemory) {
    setMemories(prevMemories => {
      let nextId;
      if (prevMemories.length === 0){
        nextId = 1;
      }
      else{
        nextId = prevMemories[prevMemories.length-1].id + 1;
      }
      const idMemory = {
        id: nextId,
        ...newMemory
      };

      return [
        ...prevMemories,
        idMemory
      ]
    })
  }


  //Deletes a memory
  function deleteMemory(id) {
    setMemories(function(prevMemories) {
      return prevMemories.filter(function(memory){
        return memory.id !== id;
      });
    });
  }

  //Edits a memory
  function editMemory (updatedMemory) {
    setMemories(function(prevMemories) {
      return prevMemories.map(function (memory) {
        if (updatedMemory.id === memory.id) {
          return updatedMemory
        }
        return memory;
      });
    });
  }

  return (
    <div
        className="
            relative
            min-h-screen
            bg-pink-50
            relative
            overflow-hidden
        "
    >
      <>
        <motion.img
            src={heart}
            className="
                absolute
                top-10
                left-10
                w-8
                opacity-80
                pointer-events-none
                select-none
            "
            animate={{ y: [-4, 4, -4] }}
            transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }}
        />

        <motion.img
            src={cloud}
            className="
                absolute
                top-40
                left-1/4
                w-20
                opacity-50
                pointer-events-none
            "
            animate={{ x: [-10, 10, -10] }}
            transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut"
            }}
        />
    </>
      <div className="max-w-6xl mx-auto px-8 py-10">
        <header className="relative mb-12 text-center">
          <h1
              className="
                  font-['Pixelify_Sans']
                  text-6xl
                  font-bold
                  tracking-wide
                  text-pink-500
                  drop-shadow-md
              "
          >
              PIXEL LOVE
          </h1>

          <p
              className="
                  mt-4
                  text-lg
                  text-gray-600
              "
          >
              Every memory has a heartbeat...
          </p>

      </header>
      
      <main>
        <div className="flex justify-center mb-6">
          <motion.button 
            whileHover={{ scale: 1.05, y: -4, }}
            transition={{ duration: 0.1}}
            whileTap={{ scale: 0.95 }}
            className="
              bg-pink-500
              text-white
              hover:bg-pink-600
              rounded-xl
              px-8
              py-4
              font-['Pixelify_Sans']
              tracking-wide
              cursor-pointer
              shadow-lg
            "
            onClick={() => setShowForm(prev => !prev)}>
            {showForm ? "❌ Cancel" : "❤️ Add Memory"}
          </motion.button>
        </div>
          <AnimatePresence>
          {showForm && (
            <motion.div
            key="add-form"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y:-20}}
            transition={{ duration: 0.4}}
            >
              <AddMemoryForm 
                onAddMemory={addMemory} 
                onClose={() => setShowForm(false)}
              />
            </motion.div>
          )}
          </AnimatePresence>
        <div className="
          mt-6
          columns-1
          md:columns-2
          lg:columns-3
          gap-8
        ">
          {memoryCards}
        </div>
        <AnimatePresence>
          {selectedMemory && (
            <motion.div
              className="
                fixed
                inset-0
                bg-black/50
                flex
                items-center
                justify-center
                p-6
                z-50
                backdrop-blur-sm
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMemory(null)}
            >
              <motion.div
                layoutId={`card-${selectedMemory.id}`}
                className="
                  relative
                  bg-pink-50
                  rounded-xl
                  shadow-2xl
                  p-6
                  max-w-2xl
                  w-full
                  space-y-4
                "
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedMemory(null)}
                  className="
                    absolute
                    top-4
                    right-4
                    w-10
                    h-10
                    rounded-full
                    flex
                    items-center
                    justify-center
                    text-2xl
                    text-gray-500
                    hover:bg-pink-100
                    hover:text-pink-600
                    transition-all
                    duration-200
                    cursor-pointer
                "
                >
                  ✕
                </button>
                {selectedMemory.image && (
                  <motion.img
                    layoutId={`image-${selectedMemory.id}`}
                    src={selectedMemory.image}
                    alt={selectedMemory.title}
                    className="
                      w-full
                      h-80
                      object-cover
                      rounded-xl
                    "
                  />
                )}

                <motion.h2
                  layoutId={`title-${selectedMemory.id}`}
                  className="text-3xl font-bold"
                >
                  {selectedMemory.title}
                </motion.h2>

                <motion.p
                  layoutId={`date-${selectedMemory.id}`}
                  className="text-gray-400"
                >
                  {selectedMemory.date}
                </motion.p>

                <p className="text-gray-700">
                  {selectedMemory.description}
                </p>
                
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      </div>
    </div>
  );
}

export default App;