import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, ImagePlus } from "lucide-react";
import toast from "react-hot-toast";

import {
    getProductById,
    updateProduct,
    uploadProductImage
} from "../services/productService";

import {
    getStates,
    getDistricts,
    getMandals,
    getVillages
} from "../services/locationService";

function EditProduct() {

    const navigate = useNavigate();
    const { id } = useParams();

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
        loadProduct();
    }, [id]);

    const loadProduct = async () => {
        try {
            const [product, stateData] = await Promise.all([
                getProductById(id),
                getStates()
            ]);
            console.log("EDIT PRODUCT RESPONSE:", product);

            setStates(stateData);

            const stateId = product.stateId ?? product.state?.id ?? "";
            const districtId = product.districtId ?? product.district?.id ?? "";
            const mandalId = product.mandalId ?? product.mandal?.id ?? "";
            const villageId = product.villageId ?? product.village?.id ?? "";

            setFormData({
                cropName: product.cropName || "",
                description: product.description || "",
                pricePerUnit: product.pricePerUnit ?? "",
                quantityAvailable: product.quantityAvailable ?? "",
                unit: product.unit || "KG",
                imageUrl: product.imageUrl || "",
                stateId: String(stateId),
                districtId: String(districtId),
                mandalId: String(mandalId),
                villageId: String(villageId)
            });

            setPreview(product.imageUrl || "");

            if (stateId) {
                const data = await getDistricts(stateId);
                setDistricts(data);
            }

            if (districtId) {
                const data = await getMandals(districtId);
                setMandals(data);
            }

            if (mandalId) {
                const data = await getVillages(mandalId);
                setVillages(data);
            }

        } catch (error) {
            console.error(error);
            toast.error("Failed to load product details");
        }
    };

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
            setDistricts(await getDistricts(stateId));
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
            setMandals(await getMandals(districtId));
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
            setVillages(await getVillages(mandalId));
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

        try {
            setLoading(true);

            let imageUrl = formData.imageUrl;

            if (image) {
                const uploadResponse = await uploadProductImage(image);

                imageUrl =
                    typeof uploadResponse === "string"
                        ? uploadResponse
                        : uploadResponse.imageUrl ||
                          uploadResponse.secureUrl ||
                          uploadResponse.url;

                if (!imageUrl) {
                    throw new Error("Image URL missing from upload response");
                }
            }

            const productData = {
                ...formData,
                pricePerUnit: Number(formData.pricePerUnit),
                quantityAvailable: Number(formData.quantityAvailable),
                stateId: Number(formData.stateId),
                districtId: Number(formData.districtId),
                mandalId: Number(formData.mandalId),
                villageId: Number(formData.villageId),
                imageUrl
            };

            await updateProduct(id, productData);

            toast.success("Product updated successfully!");

            
            navigate("/farmer-dashboard", {
                state: { activeTab: "My Products" }
            });

        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Failed to update product"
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
                    <h1>Edit Product</h1>
                    <p>Update your crop details and product information.</p>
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
                                    required
                                />

                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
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
                                    value={formData.villageId}
                                    onChange={handleChange}
                                    name="villageId"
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

                                <p>Choose a new image only if you want to replace the existing one.</p>

                            </section>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="save-product-btn"
                        disabled={loading}
                    >
                        <Save size={19} />
                        {loading ? "Updating Product..." : "Save Changes"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default EditProduct;