import { useState } from "react";

const inputClasses = `
    w-full
    rounded-lg
    border
    border-gray-300
    px-3
    py-2
    focus:outline-none
    focus:ring-2
    focus:ring-pink-200
    focus:bg-white
    transition-all
    duration-300
`;

function AddMemoryForm({ onAddMemory, onClose }) {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    

    function handleSubmit(event) {
        event.preventDefault();

        const newMemory = {
            title,
            date,
            description,
            image,
        };

        if (
            !title.trim() ||
            !date.trim() ||
            !description.trim()
        ) {
            return;
        }

        onAddMemory(newMemory);

        setTitle("");
        setDate("");
        setDescription("");
        setImage(null);
        
        onClose();
    }

    function handleImageChange(event) {
        const file = event.target.files[0];
        if(!file) return;
        const reader = new FileReader();
        reader.onload = function () {
            setImage(reader.result);
        };
        reader.readAsDataURL(file);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="
                max-w-lg
                mx-auto
                rounded-2xl
                bg-gray-50
                p-8
                shadow-lg
                space-y-5
            "
        >
            <h2 className="text-center text-2xl font-bold">
                ❤️ Add New Memory
            </h2>

            <div>
                <label className="mb-2 block font-medium text-gray-700">
                    Title
                </label>

                <input
                    className={inputClasses}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div>
                <label className="mb-2 block font-medium text-gray-700">
                    Date
                </label>

                <input
                    className={inputClasses}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </div>

            <div>
                <label className="mb-2 block font-medium text-gray-700">
                    Description
                </label>

                <textarea
                    className={`${inputClasses} h-32 resize-none`}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div>
                <label className="mb-2 block font-medium text-gray-700">
                    Memory Photo
                </label>

                <input
                    id="memory-add"
                    className="hidden"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                />

                <label
                    htmlFor="memory-add"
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
                    {image ? "📷 Change Photo":"📷 Add Photo"}
                </label>
                {image && (
                    <img
                        src={image}
                        alt="Preview"
                        className="
                            mt-4
                            max-h-64
                            w-full
                            rounded-xl
                            object-cover
                            shadow-md
                        "
                    />
                )}
            </div>

            <button
                type="submit"
                className="
                    w-full
                    rounded-lg
                    bg-pink-500
                    py-3
                    font-semibold
                    text-white
                    transition-colors
                    duration-200
                    hover:bg-pink-600
                "
            >
                Add Memory
            </button>
        </form>
    );
}

export default AddMemoryForm;