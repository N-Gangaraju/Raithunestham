package com.raithunestham.farmer.importer;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.List;

import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.raithunestham.farmer.entity.District;
import com.raithunestham.farmer.entity.Mandal;
import com.raithunestham.farmer.entity.State;
import com.raithunestham.farmer.entity.Village;
import com.raithunestham.farmer.repository.DistrictRepository;
import com.raithunestham.farmer.repository.MandalRepository;
import com.raithunestham.farmer.repository.StateRepository;
import com.raithunestham.farmer.repository.VillageRepository;


@Component
public class LgdDataImporter {

	 	private final StateRepository stateRepository;
	    private final DistrictRepository districtRepository;
	    private final MandalRepository mandalRepository;
	    private final VillageRepository villageRepository;

	    public LgdDataImporter(
	            StateRepository stateRepository,
	            DistrictRepository districtRepository,
	            MandalRepository mandalRepository,
	            VillageRepository villageRepository) {

	        this.stateRepository = stateRepository;
	        this.districtRepository = districtRepository;
	        this.mandalRepository = mandalRepository;
	        this.villageRepository = villageRepository;
	    }
	    
	    private List<CSVRecord> readTsv(String fileName) throws IOException {

	        ClassPathResource resource =
	                new ClassPathResource("lgd/" + fileName);

	        try (BufferedReader reader = new BufferedReader(
	                    new InputStreamReader(
	                            resource.getInputStream(),
	                            StandardCharsets.UTF_8));

	             CSVParser parser = CSVFormat.TDF.builder()
	                    .setHeader()
	                    .setSkipHeaderRecord(true)
	                    .get()
	                    .parse(reader)) {

	            return parser.getRecords();
	        }
	    }
	    @Transactional
	    public void importStates() throws IOException {

	        List<CSVRecord> records = readTsv("states.csv");

	        for (CSVRecord record : records) {

	            Integer lgdCode = Integer.parseInt(
	                    record.get("state_code").trim());

	            String stateName = record.get("state_name_english").trim();

	            // Import Telangana only for now
	            if (lgdCode != 36) {
	                continue;
	            }

	            State state = stateRepository.findByLgdCode(lgdCode)
	                    .orElseGet(() -> stateRepository
	                            .findByStateNameIgnoreCase(stateName)
	                            .orElse(new State()));

	            state.setLgdCode(lgdCode);
	            state.setStateName(stateName);

	            stateRepository.save(state);
	        }

	        System.out.println("Telangana state imported successfully!");
	    }
	    @Transactional
	    public void importDistricts() throws IOException {

	        List<CSVRecord> records = readTsv("districts.csv");

	        State telangana = stateRepository.findByLgdCode(36)
	                .orElseThrow(() ->
	                        new RuntimeException("Telangana state not found!"));

	        for (CSVRecord record : records) {

	            Integer stateCode = Integer.parseInt(
	                    record.get("state_code").trim());

	            // Import Telangana districts only
	            if (stateCode != 36) {
	                continue;
	            }

	            Integer districtCode = Integer.parseInt(
	                    record.get("district_code").trim());

	            String districtName =
	                    record.get("district_name_english").trim();

	            District district = districtRepository
	                    .findByLgdCode(districtCode)
	                    .orElseGet(District::new);

	            district.setLgdCode(districtCode);
	            district.setDistrictName(districtName);
	            district.setState(telangana);

	            districtRepository.save(district);
	        }

	        System.out.println("Telangana districts imported successfully!");
	    }
	    @Transactional
	    public void importMandals() throws IOException {

	        List<CSVRecord> records = readTsv("sub-districts.csv");

	        for (CSVRecord record : records) {

	            Integer stateCode = Integer.parseInt(
	                    record.get("state_code").trim());

	            if (stateCode != 36) {
	                continue;
	            }

	            Integer districtCode = Integer.parseInt(
	                    record.get("district_code").trim());

	            Integer mandalCode = Integer.parseInt(
	                    record.get("subdistrict_code").trim());

	            String mandalName =
	                    record.get("subdistrict_name_english").trim();

	            District district = districtRepository
	                    .findByLgdCode(districtCode)
	                    .orElseThrow(() ->
	                            new RuntimeException(
	                                    "District not found: " + districtCode));

	            Mandal mandal = mandalRepository
	                    .findByLgdCode(mandalCode)
	                    .orElseGet(Mandal::new);

	            mandal.setLgdCode(mandalCode);
	            mandal.setMandalName(mandalName);
	            mandal.setDistrict(district);

	            mandalRepository.save(mandal);
	        }

	        System.out.println("Telangana mandals imported successfully!");
	    }
	    @Transactional
	    public void importVillages() throws IOException {

	        List<CSVRecord> records = readTsv("villages.csv");

	        for (CSVRecord record : records) {

	            Integer stateCode = Integer.parseInt(
	                    record.get("stateCode").trim());

	            // Import Telangana villages only
	            if (stateCode != 36) {
	                continue;
	            }

	            Integer mandalCode = Integer.parseInt(
	                    record.get("subdistrictCode").trim());

	            Integer villageCode = Integer.parseInt(
	                    record.get("villageCode").trim());

	            String villageName =
	                    record.get("villageNameEnglish").trim();

	            Mandal mandal = mandalRepository.findByLgdCode(mandalCode)
	            	    .orElseGet(() -> {
	            	        Integer districtCode = Integer.parseInt(record.get("districtCode").trim());
	            	        String mandalName = record.get("subdistrictNameEnglish").trim();

	            	        District district = districtRepository.findByLgdCode(districtCode)
	            	            .orElseThrow(() -> new RuntimeException("District not found: " + districtCode));

	            	        Mandal newMandal = new Mandal();
	            	        newMandal.setLgdCode(mandalCode);
	            	        newMandal.setMandalName(mandalName);
	            	        newMandal.setDistrict(district);

	            	        return mandalRepository.save(newMandal);
	            	    });

	            Village village = villageRepository
	                    .findByLgdCode(villageCode)
	                    .orElseGet(Village::new);

	            village.setLgdCode(villageCode);
	            village.setVillageName(villageName);
	            village.setMandal(mandal);

	            villageRepository.save(village);
	        }

	        System.out.println("Telangana villages imported successfully!");
	    }
}
