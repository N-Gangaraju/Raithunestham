import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronDown, Check } from "lucide-react";
import paddyImage from "../assets/images/paddy.jpg";
import {
    getStates,
    getDistricts,
    getMandals,
    getVillages
} from "../services/locationService";
import {
    getAllProducts,
    filterProductsByState,
    filterProductsByDistrict,
    filterProductsByMandal,
    filterProductsByVillage
} from "../services/productService";
import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";




function Products() {

        const [products, setProducts] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState("");
        const [searchTerm, setSearchTerm] = useState("");
        const [sortOrder, setSortOrder] = useState("");
        const [sortOpen, setSortOpen] = useState(false);
        const [selectedCrop, setSelectedCrop] = useState("All");
        const [minPrice, setMinPrice] = useState("");
        const [maxPrice, setMaxPrice] = useState("");
        const [appliedMinPrice, setAppliedMinPrice] = useState("");
        const [appliedMaxPrice, setAppliedMaxPrice] = useState("");
        const [currentPage, setCurrentPage] = useState(1);
          // Location dropdown data
          const [states, setStates] = useState([]);
          const [districts, setDistricts] = useState([]);
          const [mandals, setMandals] = useState([]);
          const [villages, setVillages] = useState([]);

          // Selected location IDs
          const [selectedState, setSelectedState] = useState("");
          const [selectedDistrict, setSelectedDistrict] = useState("");
          const [selectedMandal, setSelectedMandal] = useState("");
          const [selectedVillage, setSelectedVillage] = useState("");

           const location = useLocation();
            const searchParams = new URLSearchParams(location.search);
            const initialSearch = searchParams.get("search") || "";

          // Clear all filters
          const handleClearFilters = () => {
              setSearchTerm("");
              setSelectedCrop("All");

              setMinPrice("");
              setMaxPrice("");
              setAppliedMinPrice("");
              setAppliedMaxPrice("");

              setSelectedState("");
              setSelectedDistrict("");
              setSelectedMandal("");
              setSelectedVillage("");

              setDistricts([]);
              setMandals([]);
              setVillages([]);

              setSortOrder("");
              setSortOpen(false);
          };
          useEffect(() => {
                setSearchTerm(initialSearch);
            }, [initialSearch]);

       useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getAllProducts();
                setProducts(data);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Fetch all states when Products page loads
      useEffect(() => {
          const fetchStates = async () => {
              try {
                  const data = await getStates();
                  console.log("STATE API RESPONSE:", data);
                  setStates(data);
              } catch (error) {
                  console.error("Failed to fetch states:", error);
              }
          };

          fetchStates();
      }, []);

     // When state changes, fetch districts
const handleStateChange = async (stateId) => {
    setSelectedState(stateId);
    setSelectedDistrict("");
    setSelectedMandal("");
    setSelectedVillage("");

    setDistricts([]);
    setMandals([]);
    setVillages([]);

    if (!stateId) return;

    try {
        const data = await getDistricts(stateId);
        console.log("DISTRICT API RESPONSE:", data);
        setDistricts(data);
    } catch (error) {
        console.error("Failed to fetch districts:", error);
    }
};

// When district changes, fetch mandals
const handleDistrictChange = async (districtId) => {
    setSelectedDistrict(districtId);
    setSelectedMandal("");
    setSelectedVillage("");

    setMandals([]);
    setVillages([]);

    if (!districtId) return;

    try {
        const data = await getMandals(districtId);
        setMandals(data);
    } catch (error) {
        console.error("Failed to fetch mandals:", error);
    }
};

    // When mandal changes, fetch villages
    const handleMandalChange = async (mandalId) => {
        setSelectedMandal(mandalId);
        setSelectedVillage("");

        setVillages([]);

        if (!mandalId) return;

        try {
            const data = await getVillages(mandalId);

            console.log("SELECTED MANDAL ID:", mandalId);
            console.log("VILLAGE API RESPONSE:", data);

            setVillages(data);
        } catch (error) {
            console.error("Failed to fetch villages:", error);
        }
    }; 


    const cropCategories = [
    "All",
    ...new Set(
        products
            .filter((product) => product.active)
            .map((product) => product.cropName)
            .filter(Boolean)
    )
];

      const filteredProducts = products.filter((product) => {
      const search = searchTerm.toLowerCase().trim();
      const price = Number(product.pricePerUnit);
      const matchesMinPrice =
          appliedMinPrice === "" || price >= Number(appliedMinPrice);
      const matchesMaxPrice =
          appliedMaxPrice === "" || price <= Number(appliedMaxPrice);

      const matchesSearch =
          (product.cropName || "").toLowerCase().includes(search) ||
          (product.description || "").toLowerCase().includes(search);

      const matchesCrop =
          selectedCrop === "All" ||
          product.cropName === selectedCrop;

          // Location filters
          const matchesState =
              !selectedState ||
              String(product.stateId) === String(selectedState);

          const matchesDistrict =
              !selectedDistrict ||
              String(product.districtId) === String(selectedDistrict);

          const matchesMandal =
              !selectedMandal ||
              String(product.mandalId) === String(selectedMandal);

          const matchesVillage =
              !selectedVillage ||
              String(product.villageId) === String(selectedVillage);

      return product.active && matchesSearch && matchesCrop && matchesMinPrice && matchesMaxPrice && matchesState && matchesDistrict && matchesMandal && matchesVillage;
  });

    const sortedProducts = [...filteredProducts].sort((a, b) => {
      if (sortOrder === "low-to-high") {
          return Number(a.pricePerUnit) - Number(b.pricePerUnit);
      }

      if (sortOrder === "high-to-low") {
          return Number(b.pricePerUnit) - Number(a.pricePerUnit);
      }

      return 0;
  });

    // PAGINATION

    const productsPerPage = 8;

    const totalPages = Math.ceil(
        sortedProducts.length / productsPerPage
    );

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentProducts = sortedProducts.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

  return (
    <div className="marketplace-page">

         <Navbar />


      <section className="marketplace-header">
        <span>🌾 FARMER TO BUYER MARKETPLACE</span>
        <h1>Explore Fresh Products</h1>
        <p>
          Discover quality agricultural produce directly from
          Telangana farmers.
        </p>

        <div className="marketplace-search">
          <Search size={20} />
          <input
                type="text"
                placeholder="Search rice, cotton, maize..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          <button onClick={() => setSearchTerm(searchTerm.trim())}>
            Search
            </button>
        </div>
      </section>

      <section className="marketplace-content">

        {/* CROP CATEGORY FILTER */}

          <div className="crop-filter-section">

              <div className="crop-filter-heading">
                  <h3>Browse by Crop</h3>
                  <p>Find the agricultural products you're looking for.</p>
              </div>

              <div className="crop-filter-buttons">

                  {cropCategories.map((crop) => (
                      <button
                          key={crop}
                          className={
                              selectedCrop === crop
                                  ? "crop-filter-btn active"
                                  : "crop-filter-btn"
                          }
                          onClick={() => setSelectedCrop(crop)}
                      >
                          {crop === "All" ? "🌾 All Crops" : crop}
                      </button>
                  ))}

              </div>

          </div>
          <button
              className="clear-all-filters-btn"
              onClick={handleClearFilters}
          >
              Clear All Filters
          </button> 
        {/* Location Filters */}
          <div className="location-filters">

              {/* State */}
              <div className="location-filter">
                  <label>State</label>
                  <select
                      value={selectedState}
                      onChange={(e) => handleStateChange(e.target.value)}
                  >
                      <option value="">Select State</option>
                      {states.map((state) => (
                          <option key={state.id} value={state.id}>
                              {state.stateName}
                          </option>
                      ))}
                  </select>
              </div>

              {/* District */}
              <div className="location-filter">
                  <label>District</label>
                  <select
                      value={selectedDistrict}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      disabled={!selectedState}
                  >
                      <option value="">Select District</option>
                      {districts.map((district) => (
                          <option key={district.id} value={district.id}>
                              {district.districtName}
                          </option>
                      ))}
                  </select>
              </div>

              {/* Mandal */}
              <div className="location-filter">
                  <label>Mandal</label>
                  <select
                      value={selectedMandal}
                      onChange={(e) => handleMandalChange(e.target.value)}
                      disabled={!selectedDistrict}
                  >
                      <option value="">Select Mandal</option>
                      {mandals.map((mandal) => (
                          <option key={mandal.id} value={mandal.id}>
                              {mandal.mandalName}
                          </option>
                      ))}
                  </select>
              </div>

              {/* Village */}
              <div className="location-filter">
                  <label>Village</label>
                  <select
                      value={selectedVillage}
                      onChange={(e) => setSelectedVillage(e.target.value)}
                      disabled={!selectedMandal}
                  >
                      <option value="">Select Village</option>
                      {villages.map((village) => (
                          <option key={village.id} value={village.id}>
                              {village.villageName}
                          </option>
                      ))}
                  </select>
              </div>

          </div> 
            {/* PRICE FILTER */}

<div className="price-filter-section">

    <div className="price-filter-heading">
        <h3>Filter by Price</h3>
        <p>Choose your preferred price range.</p>
    </div>

    <div className="price-filter-controls">

        <div className="price-input-group">
            <span>₹</span>
            <input
                type="number"
                placeholder="Minimum price"
                value={minPrice}
                min="0"
                onChange={(e) => setMinPrice(e.target.value)}
            />
        </div>

        <div className="price-input-group">
            <span>₹</span>
            <input
                type="number"
                placeholder="Maximum price"
                value={maxPrice}
                min="0"
                onChange={(e) => setMaxPrice(e.target.value)}
            />
        </div>

        <button
            className="apply-price-btn"
            onClick={() => {
                setAppliedMinPrice(minPrice);
                setAppliedMaxPrice(maxPrice);
            }}
        >
            Apply Filter
        </button>

        <button
            className="clear-price-btn"
            onClick={() => {
                setMinPrice("");
                setMaxPrice("");
                setAppliedMinPrice("");
                setAppliedMaxPrice("");
            }}
        >
            Clear
        </button>

    </div>
</div>


{/* AVAILABLE PRODUCTS */}

<div className="marketplace-title">

    <div>
        <h2>Available Products</h2>
        <p>Explore agricultural products from local farmers.</p>
    </div>

    {/* SORT DROPDOWN */}

    <div className="custom-sort">

        <button
            className={`sort-button ${sortOpen ? "active" : ""}`}
            onClick={() => setSortOpen(!sortOpen)}
        >
            <span>
                {sortOrder === "low-to-high"
                    ? "Price: Low to High"
                    : sortOrder === "high-to-low"
                    ? "Price: High to Low"
                    : "Sort By: Default"}
            </span>

            <ChevronDown
                size={18}
                className={sortOpen ? "sort-arrow rotated" : "sort-arrow"}
            />
        </button>

        {sortOpen && (
            <div className="sort-dropdown">

                <div className="sort-dropdown-heading">
                    SORT PRODUCTS
                </div>

                <button
                    className={sortOrder === "" ? "sort-option selected" : "sort-option"}
                    onClick={() => {
                        setSortOrder("");
                        setSortOpen(false);
                    }}
                >
                    Default
                    {sortOrder === "" && <Check size={17} />}
                </button>

                <button
                    className={sortOrder === "low-to-high" ? "sort-option selected" : "sort-option"}
                    onClick={() => {
                        setSortOrder("low-to-high");
                        setSortOpen(false);
                    }}
                >
                    Price: Low to High
                    {sortOrder === "low-to-high" && <Check size={17} />}
                </button>

                <button
                    className={sortOrder === "high-to-low" ? "sort-option selected" : "sort-option"}
                    onClick={() => {
                        setSortOrder("high-to-low");
                        setSortOpen(false);
                    }}
                >
                    Price: High to Low
                    {sortOrder === "high-to-low" && <Check size={17} />}
                </button>

            </div>
        )}

    </div>
</div>


{/* PRODUCT DISPLAY */}

{loading ? (

    <div className="marketplace-empty">
        <h3>Loading fresh products...</h3>
    </div>

) : error ? (

    <div className="marketplace-empty">
        <h3>{error}</h3>
    </div>

) : filteredProducts.length === 0 ? (

    <div className="no-products">
        <div>🌱</div>
        <h3>No Matching Products Found</h3>
        <p>Try searching with another crop name.</p>
    </div>

) : (

    <>
        <div className="product-grid">

            {currentProducts.map((product) => (
                <Link
                    to={`/products/${product.id}`}
                    className="product-card-link"
                    key={product.id}
                >
                    <div className="product-card">

                        <div className="product-image">
                            <img
                                src={
                                    product.imageUrl?.startsWith("https://")
                                        ? product.imageUrl
                                        : paddyImage
                                }
                                alt={product.cropName}
                                onError={(e) => {
                                    e.currentTarget.src = paddyImage;
                                }}
                            />
                        </div>

                        <div className="product-info">
                            <h3>{product.cropName}</h3>

                            <p>{product.description}</p>

                            <h2>
                                ₹{Number(product.pricePerUnit).toLocaleString("en-IN")}
                                <span> / {product.unit}</span>
                            </h2>

                            <div className="stock-label">
                                {product.quantityAvailable} {product.unit} available
                            </div>

                            <small>Product #{product.id}</small>
                        </div>

                    </div>
                </Link>
            ))}

        </div>

        {totalPages > 1 && (
            <div className="products-pagination">

                <button
                    className="pagination-btn"
                    onClick={() => setCurrentPage(prev => prev - 1)}
                    disabled={currentPage === 1}
                >
                    Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index + 1}
                        className={`pagination-number ${
                            currentPage === index + 1 ? "active" : ""
                        }`}
                        onClick={() => setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}

                <button
                    className="pagination-btn"
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>

            </div>
        )}
    </>

)}
</section>

</div>
);
}

export default Products;

