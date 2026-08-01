import { useState } from "react";
import { motion } from "framer-motion";

function MemoryCard({ memory, onDelete, onSave, onOpen }) {
    const [isEditing, setIsEditing] = useState(false);

    const [title, setTitle] = useState(memory.title);
    const [date, setDate] = useState(memory.date);
    const [description, setDescription] = useState(memory.description);
    const [image, setImage] = useState(memory.image);
    function handleSubmit(event) {
        event.preventDefault();

        const updatedMemory = {
            id: memory.id,
            title,
            date,
            description,
            image,
        };

        onSave(updatedMemory);
        setIsEditing(false);
    }
    function handleImageChange(event) {
        const file = event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        
        reader.onload = function () {
            setImage(reader.result);
        };

        reader.readAsDataURL(file);
    }

    return (
        <motion.div
            layout
            layoutId={`card-${memory.id}`}
            className="
                break-inside-avoid-column
                mb-8
                bg-pink-50
                rounded-xl
                shadow-lg
                p-6
                space-y-4
            "
        >
            {isEditing ? (
                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >   
                    <div className="space-y-2">
                        <img 
                            src={image}
                            alt={title}
                            className="
                                w-full
                                h-56
                                object-cover
                                rounded-lg
                            "
                        />
                        <input  
                            id={`memory-photo-${memory.id}`}
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                        />
                        <label 
                            htmlFor={`memory-photo-${memory.id}`}
                            className="
                                inline-block
                                px-4
                                py-3
                                rounded-lg
                                bg-pink-500
                                text-white
                                font-medium
                                cursor-pointer
                                hover:bg-pink-600
                                transition-colors
                                duration-200
                            "    
                        >
                            📷 Change Photo
                        </label>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Title
                            </label>

                            <input
                                type="text"
                                value={title}
                                onChange={(event) =>
                                    setTitle(event.target.value)
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-pink-200
                                    px-3
                                    py-2
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-pink-300
                                "
                            />
                        </div>

                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Date
                            </label>

                            <input
                                type="text"
                                value={date}
                                onChange={(event) =>
                                    setDate(event.target.value)
                                }
                                className="
                                    w-full
                                    rounded-lg
                                    border
                                    border-pink-200
                                    px-3
                                    py-2
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-pink-300
                                "
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>

                        <textarea
                            rows={4}
                            value={description}
                            onChange={(event) =>
                                setDescription(event.target.value)
                            }
                            className="
                                w-full
                                rounded-lg
                                border
                                border-pink-200
                                px-3
                                py-2
                                resize-none
                                focus:outline-none
                                focus:ring-2
                                focus:ring-pink-300
                            "
                        />
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setTitle(memory.title);
                                setDate(memory.date);
                                setDescription(memory.description);
                                setIsEditing(false);
                                setImage(memory.image);
                            }}
                            className="
                                px-4
                                py-2
                                rounded-lg
                                bg-gray-200
                                hover:bg-gray-300
                                transition-colors
                                duration-200
                            "
                        >
                            ❌ Cancel
                        </button>

                        <button
                            type="submit"
                            className="
                                px-4
                                py-2
                                rounded-lg
                                bg-pink-500
                                text-white
                                hover:bg-pink-600
                                transition-colors
                                duration-200
                            "
                        >
                            💾 Save
                        </button>
                    </div>
                </form>
            ) : (
                <>
                    {memory.image && (
                        <motion.img 
                            whileHover={{
                                scale:1.02
                            }}
                            layoutId={`image-${memory.id}`}
                            onClick={() => onOpen(memory)}
                            key={memory.image}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            layout 
                            src={memory.image}
                            alt={memory.title}
                            className="
                                w-full
                                h-56
                                object-cover
                                rounded-xl
                                shadow-md
                                mb-4
                                cursor-pointer
                            "
                        />
                    )}
                    <motion.h2 layoutId={`title-${memory.id}`} className="font-bold text-xl">{memory.title}</motion.h2>

                    <motion.p layoutId={`date-${memory.id}`} className="text-sm text-gray-500">
                        {memory.date}
                    </motion.p>

                    <p className="text-base text-gray-700 break-words">
                        {memory.description}
                    </p>

                    <div className="flex items-center justify-between">
                        <button
                            className="
                                p-2
                                rounded-lg
                                hover:bg-pink-100
                                transition-colors
                                duration-300
                            "
                            onClick={() => setIsEditing(true)}
                        >
                            ✏️ Edit
                        </button>

                        <button
                            className="
                                p-2
                                rounded-lg
                                hover:bg-red-100
                                hover:text-red-600
                                transition-colors
                                duration-300
                            "
                            onClick={() => onDelete(memory.id)}
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </>
            )}
        </motion.div>
    );
}

export default MemoryCard;