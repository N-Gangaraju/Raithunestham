package com.raithunestham.product.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.raithunestham.product.entity.CropSynonym;
import com.raithunestham.product.repository.CropSynonymRepository;

@Component
public class CropSynonymDataInitializer implements CommandLineRunner {

    private final CropSynonymRepository cropSynonymRepository;

    public CropSynonymDataInitializer(CropSynonymRepository cropSynonymRepository) {
        this.cropSynonymRepository = cropSynonymRepository;
    }

    @Override
    public void run(String... args) {

    	// ==================== FOOD GRAINS ====================

    	// Rice
    	addSynonym("Rice", "Rice");
    	addSynonym("Rice", "Biyyam");
    	addSynonym("Rice", "బియ్యం");

    	// Wheat
    	addSynonym("Wheat", "Wheat");
    	addSynonym("Wheat", "Godhumalu");
    	addSynonym("Wheat", "గోధుమలు");

    	// Maize
    	addSynonym("Maize", "Maize");
    	addSynonym("Maize", "Mokkajonna");
    	addSynonym("Maize", "Mokkajonnalu");
    	addSynonym("Maize", "మొక్కజొన్న");
    	addSynonym("Maize", "మొక్కజొన్నలు");

    	// Jowar
    	addSynonym("Jowar", "Jowar");
    	addSynonym("Jowar", "Jonnalu");
    	addSynonym("Jowar", "Jonna");
    	addSynonym("Jowar", "జొన్నలు");

    	// Bajra
    	addSynonym("Bajra", "Bajra");
    	addSynonym("Bajra", "Sajjalu");
    	addSynonym("Bajra", "Sajja");
    	addSynonym("Bajra", "సజ్జలు");

    	// Ragi
    	addSynonym("Ragi", "Ragi");
    	addSynonym("Ragi", "Ragulu");
    	addSynonym("Ragi", "Chodi");
    	addSynonym("Ragi", "రాగులు");

    	// Foxtail Millet
    	addSynonym("Foxtail Millet", "Foxtail Millet");
    	addSynonym("Foxtail Millet", "Korra");
    	addSynonym("Foxtail Millet", "Korralu");
    	addSynonym("Foxtail Millet", "కొర్రలు");

    	// Little Millet
    	addSynonym("Little Millet", "Little Millet");
    	addSynonym("Little Millet", "Samalu");
    	addSynonym("Little Millet", "సామలు");

    	// Kodo Millet
    	addSynonym("Kodo Millet", "Kodo Millet");
    	addSynonym("Kodo Millet", "Arikelu");
    	addSynonym("Kodo Millet", "అరికెలు");

    	// Proso Millet
    	addSynonym("Proso Millet", "Proso Millet");
    	addSynonym("Proso Millet", "Varigalu");
    	addSynonym("Proso Millet", "వరిగలు");

    	// ==================== OTHER PULSES ====================

    	// Red Gram
    	addSynonym("Red Gram", "Red Gram");
    	addSynonym("Red Gram", "Redgram");
    	addSynonym("Red Gram", "Kandulu");
    	addSynonym("Red Gram", "Kandi");
    	addSynonym("Red Gram", "కందులు");

    	// Black Gram
    	addSynonym("Black Gram", "Black Gram");
    	addSynonym("Black Gram", "Blackgram");
    	addSynonym("Black Gram", "Minumulu");
    	addSynonym("Black Gram", "Minumu");
    	addSynonym("Black Gram", "మినుములు");

    	// Horse Gram
    	addSynonym("Horse Gram", "Horse Gram");
    	addSynonym("Horse Gram", "Ulavalu");
    	addSynonym("Horse Gram", "Ulavalu Pappu");
    	addSynonym("Horse Gram", "ఉలవలు");

    	// Cowpea
    	addSynonym("Cowpea", "Cowpea");
    	addSynonym("Cowpea", "Alasandalu");
    	addSynonym("Cowpea", "Bobbarlu");
    	addSynonym("Cowpea", "అలసందలు");
    	addSynonym("Cowpea", "బొబ్బర్లు");

    	// Field Bean
    	addSynonym("Field Bean", "Field Bean");
    	addSynonym("Field Bean", "Anumulu");
    	addSynonym("Field Bean", "అనుములు");

    	// Other Pulses
    	addSynonym("Other Pulses", "Other Pulses");
    	addSynonym("Other Pulses", "Rajma");
    	addSynonym("Other Pulses", "రాజ్మా");

    	// ==================== OILSEEDS ====================

    	// Groundnut
    	addSynonym("Groundnut", "Groundnut");
    	addSynonym("Groundnut", "Peanut");
    	addSynonym("Groundnut", "Verusenaga");
    	addSynonym("Groundnut", "Pallilu");
    	addSynonym("Groundnut", "వేరుశెనగ");
    	addSynonym("Groundnut", "పల్లీలు");

    	// Soybean
    	addSynonym("Soybean", "Soybean");
    	addSynonym("Soybean", "Soya");
    	addSynonym("Soybean", "Soyabean");
    	addSynonym("Soybean", "Soyabeans");
    	addSynonym("Soybean", "Soyabean Seeds");
    	addSynonym("Soybean", "సోయాబీన్");

    	// Sesame
    	addSynonym("Sesame", "Sesame");
    	addSynonym("Sesame", "Sesamum");
    	addSynonym("Sesame", "Gingelly");
    	addSynonym("Sesame", "Nuvvulu");
    	addSynonym("Sesame", "నువ్వులు");

    	// Sunflower
    	addSynonym("Sunflower", "Sunflower");
    	addSynonym("Sunflower", "Sunflower Seeds");
    	addSynonym("Sunflower", "Poddu Thirugudu");
    	addSynonym("Sunflower", "పొద్దుతిరుగుడు");

    	// Castor
    	addSynonym("Castor", "Castor");
    	addSynonym("Castor", "Castor Seeds");
    	addSynonym("Castor", "Aamudalu");
    	addSynonym("Castor", "ఆముదాలు");

    	// Safflower
    	addSynonym("Safflower", "Safflower");
    	addSynonym("Safflower", "Kusumalu");
    	addSynonym("Safflower", "కుసుమలు");

    	// Mustard
    	addSynonym("Mustard", "Mustard");
    	addSynonym("Mustard", "Rape and Mustard");
    	addSynonym("Mustard", "Aavalu");
    	addSynonym("Mustard", "ఆవాలు");

    	// Linseed
    	addSynonym("Linseed", "Linseed");
    	addSynonym("Linseed", "Flaxseed");
    	addSynonym("Linseed", "Avise Ginjalu");
    	addSynonym("Linseed", "అవిసె గింజలు");

    	// ==================== COMMERCIAL CROPS ====================

    	// Cotton
    	addSynonym("Cotton", "Cotton");
    	addSynonym("Cotton", "Kapas");
    	addSynonym("Cotton", "Patti");
    	addSynonym("Cotton", "పత్తి");

    	// Sugarcane
    	addSynonym("Sugarcane", "Sugarcane");
    	addSynonym("Sugarcane", "Cheruku");
    	addSynonym("Sugarcane", "చెరకు");

    	// Tobacco
    	addSynonym("Tobacco", "Tobacco");
    	addSynonym("Tobacco", "Pogaku");
    	addSynonym("Tobacco", "పొగాకు");

    	// ==================== SPICES ====================

    	// Chilli
    	addSynonym("Chilli", "Chilli");
    	addSynonym("Chilli", "Chillies");
    	addSynonym("Chilli", "Red Chilli");
    	addSynonym("Chilli", "Mirapakayalu");
    	addSynonym("Chilli", "Mirchi");
    	addSynonym("Chilli", "మిరపకాయలు");
    	addSynonym("Chilli", "మిర్చి");

    	// Turmeric
    	addSynonym("Turmeric", "Turmeric");
    	addSynonym("Turmeric", "Pasupu");
    	addSynonym("Turmeric", "పసుపు");

    	// Ginger
    	addSynonym("Ginger", "Ginger");
    	addSynonym("Ginger", "Allam");
    	addSynonym("Ginger", "అల్లం");

    	// Garlic
    	addSynonym("Garlic", "Garlic");
    	addSynonym("Garlic", "Vellulli");
    	addSynonym("Garlic", "Elligadda");
    	addSynonym("Garlic", "Tellagadda");
    	addSynonym("Garlic", "వెల్లుల్లి");

    	// Coriander
    	addSynonym("Coriander", "Coriander");
    	addSynonym("Coriander", "Dhaniyalu");
    	addSynonym("Coriander", "Kothimeera");
    	addSynonym("Coriander", "ధనియాలు");
    	addSynonym("Coriander", "కొత్తిమీర");

    	// Tamarind
    	addSynonym("Tamarind", "Tamarind");
    	addSynonym("Tamarind", "Chintapandu");
    	addSynonym("Tamarind", "చింతపండు");

    	// ==================== VEGETABLES ====================

    	// Onion
    	addSynonym("Onion", "Onion");
    	addSynonym("Onion", "Ullipayalu");
    	addSynonym("Onion", "ఉల్లిపాయలు");

    	// Tomato
    	addSynonym("Tomato", "Tomato");
    	addSynonym("Tomato", "Tamata");
    	addSynonym("Tomato", "టమాటా");
    	addSynonym("Tomato", "టమోటా");

    	// Brinjal
    	addSynonym("Brinjal", "Brinjal");
    	addSynonym("Brinjal", "Eggplant");
    	addSynonym("Brinjal", "Vankaya");
    	addSynonym("Brinjal", "వంకాయ");

    	// Okra
    	addSynonym("Okra", "Okra");
    	addSynonym("Okra", "Lady Finger");
    	addSynonym("Okra", "Bendakaya");
    	addSynonym("Okra", "బెండకాయ");

    	// Potato
    	addSynonym("Potato", "Potato");
    	addSynonym("Potato", "Bangaladumpa");
    	addSynonym("Potato", "బంగాళాదుంప");

    	// ==================== FRUITS ====================

    	// Mango
    	addSynonym("Mango", "Mango");
    	addSynonym("Mango", "Mamidi");
    	addSynonym("Mango", "మామిడి");

    	// Sweet Orange
    	addSynonym("Sweet Orange", "Sweet Orange");
    	addSynonym("Sweet Orange", "Mosambi");
    	addSynonym("Sweet Orange", "Batthayi");
    	addSynonym("Sweet Orange", "బత్తాయి");

    	// Papaya
    	addSynonym("Papaya", "Papaya");
    	addSynonym("Papaya", "Boppayi");
    	addSynonym("Papaya", "బొప్పాయి");

    	// Watermelon
    	addSynonym("Watermelon", "Watermelon");
    	addSynonym("Watermelon", "Puchchakaya");
    	addSynonym("Watermelon", "పుచ్చకాయ");

    	// Muskmelon
    	addSynonym("Muskmelon", "Muskmelon");
    	addSynonym("Muskmelon", "Kharbuja");
    	addSynonym("Muskmelon", "కర్బూజ");
    }

    private void addSynonym(String canonicalName, String synonym) {

        if (cropSynonymRepository.findBySynonymIgnoreCase(synonym).isEmpty()) {

            CropSynonym cropSynonym = new CropSynonym();

            cropSynonym.setCanonicalCropName(canonicalName);
            cropSynonym.setSynonym(synonym);

            cropSynonymRepository.save(cropSynonym);
        }
    }
}