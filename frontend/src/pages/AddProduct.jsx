import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Upload, Plus, ImagePlus } from "lucide-react";
import toast from "react-hot-toast";

import {
    createProduct,
    uploadProductImage
} from "../services/productService";

import {
    getStates,
    getDistricts,
    getMandals,
    getVillages
} from "../services/locationService";

function AddProduct() {
    const navigate = useNavigate();

    const [states, setStates] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [mandals, setMandals] = useState([]);
    const [villages, setVillages] = useState([]);

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        cropName: "",
        description: "",
        pricePerUnit: "",
        quantityAvailable: "",
        unit: "KG",
        imageUrl: "",
        stateId: "",
        districtId: "",
        mandalId: "",
        villageId: ""
    });

    useEffect(() => {
        getStates()
            .then(setStates)
            .catch(() => toast.error("Failed to load states"));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleStateChange = async (e) => {
        const stateId = e.target.value;

        setFormData(prev => ({
            ...prev,
            stateId,
            districtId: "",
            mandalId: "",
            villageId: ""
        }));

        setDistricts([]);
        setMandals([]);
        setVillages([]);

        if (stateId) {
            try {
                const data = await getDistricts(stateId);
                setDistricts(data);
            } catch {
                toast.error("Failed to load districts");
            }
        }
    };

    const handleDistrictChange = async (e) => {
        const districtId = e.target.value;

        setFormData(prev => ({
            ...prev,
            districtId,
            mandalId: "",
            villageId: ""
        }));

        setMandals([]);
        setVillages([]);

        if (districtId) {
            try {
                const data = await getMandals(districtId);
                setMandals(data);
            } catch {
                toast.error("Failed to load mandals");
            }
        }
    };

    const handleMandalChange = async (e) => {
        const mandalId = e.target.value;

        setFormData(prev => ({
            ...prev,
            mandalId,
            villageId: ""
        }));

        setVillages([]);

        if (mandalId) {
            try {
                const data = await getVillages(mandalId);
                setVillages(data);
            } catch {
                toast.error("Failed to load villages");
            }
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select an image");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image must be below 5 MB");
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Please upload a product image");
            return;
        }

        try {
            setLoading(true);

            // Upload image to Cloudinary
            const uploadResponse = await uploadProductImage(image);

            const uploadedImageUrl =
                typeof uploadResponse === "string"
                    ? uploadResponse
                    : uploadResponse.imageUrl ||
                      uploadResponse.secureUrl ||
                      uploadResponse.url;

            if (!uploadedImageUrl) {
                throw new Error("Image URL missing from upload response");
            }

            // Create product
            const productData = {
                ...formData,
                pricePerUnit: Number(formData.pricePerUnit),
                quantityAvailable: Number(formData.quantityAvailable),
                stateId: Number(formData.stateId),
                districtId: Number(formData.districtId),
                mandalId: Number(formData.mandalId),
                villageId: Number(formData.villageId),
                imageUrl: uploadedImageUrl
            };

            await createProduct(productData);

            toast.success("Product added successfully!");

            navigate("/farmer-dashboard");

        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Failed to add product"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-product-page">

            <button
                className="back-dashboard-btn"
                onClick={() => navigate("/farmer-dashboard")}
            >
                <ArrowLeft size={18} />
                Back to Dashboard
            </button>

            <div className="add-product-container">

                <div className="add-product-heading">
                    <span>FARMER MARKETPLACE</span>
                    <h1>Add New Product</h1>
                    <p>Share your harvest with buyers across Telangana.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="add-product-layout">

                        <div className="add-product-main">

                            <section className="add-product-section">
                                <h3>Basic Information</h3>

                                <label>Crop Name *</label>
                                <input
                                    name="cropName"
                                    value={formData.cropName}
                                    onChange={handleChange}
                                    placeholder="e.g. Paddy, Cotton, Maize"
                                    required
                                />

                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Describe your product..."
                                    maxLength={1000}
                                    required
                                />
                            </section>

                            <section className="add-product-section">
                                <h3>Pricing & Quantity</h3>

                                <div className="add-product-row">

                                    <div>
                                        <label>Price per Unit (₹) *</label>
                                        <input
                                            type="number"
                                            name="pricePerUnit"
                                            value={formData.pricePerUnit}
                                            onChange={handleChange}
                                            min="0.01"
                                            step="0.01"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label>Available Quantity *</label>
                                        <input
                                            type="number"
                                            name="quantityAvailable"
                                            value={formData.quantityAvailable}
                                            onChange={handleChange}
                                            min="0.01"
                                            step="0.01"
                                            required
                                        />
                                    </div>

                                </div>

                                <label>Measurement Unit *</label>

                                <select
                                    name="unit"
                                    value={formData.unit}
                                    onChange={handleChange}
                                >
                                    <option value="KG">Kilogram (KG)</option>
                                    <option value="QUINTAL">Quintal</option>
                                    <option value="TONNE">Tonne</option>
                                    <option value="BAG">Bag</option>
                                    <option value="PIECE">Piece</option>
                                </select>
                            </section>

                            <section className="add-product-section">
                                <h3>Product Location</h3>

                                <label>State *</label>
                                <select
                                    value={formData.stateId}
                                    onChange={handleStateChange}
                                    required
                                >
                                    <option value="">Select State</option>
                                    {states.map(s => (
                                        <option key={s.id} value={s.id}>
                                            {s.stateName}
                                        </option>
                                    ))}
                                </select>

                                <label>District *</label>
                                <select
                                    value={formData.districtId}
                                    onChange={handleDistrictChange}
                                    disabled={!formData.stateId}
                                    required
                                >
                                    <option value="">Select District</option>
                                    {districts.map(d => (
                                        <option key={d.id} value={d.id}>
                                            {d.districtName}
                                        </option>
                                    ))}
                                </select>

                                <label>Mandal *</label>
                                <select
                                    value={formData.mandalId}
                                    onChange={handleMandalChange}
                                    disabled={!formData.districtId}
                                    required
                                >
                                    <option value="">Select Mandal</option>
                                    {mandals.map(m => (
                                        <option key={m.id} value={m.id}>
                                            {m.mandalName}
                                        </option>
                                    ))}
                                </select>

                                <label>Village *</label>
                                <select
                                    name="villageId"
                                    value={formData.villageId}
                                    onChange={handleChange}
                                    disabled={!formData.mandalId}
                                    required
                                >
                                    <option value="">Select Village</option>
                                    {villages.map(v => (
                                        <option key={v.id} value={v.id}>
                                            {v.villageName}
                                        </option>
                                    ))}
                                </select>

                            </section>

                        </div>

                        <div className="add-product-image-section">

                            <section className="add-product-section">
                                <h3>Product Image</h3>

                                <label className="product-image-upload">

                                    {preview ? (
                                        <img src={preview} alt="Product preview" />
                                    ) : (
                                        <>
                                            <ImagePlus size={42} />
                                            <strong>Upload Product Image</strong>
                                            <span>PNG, JPG up to 5 MB</span>
                                        </>
                                    )}

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />

                                </label>

                                <button
                                    type="button"
                                    className="remove-product-image"
                                    onClick={() => {
                                        setImage(null);
                                        setPreview("");
                                    }}
                                >
                                    Remove Image
                                </button>

                            </section>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="save-product-btn"
                        disabled={loading}
                    >
                        <Plus size={19} />
                        {loading ? "Saving Product..." : "Publish Product"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AddProduct;