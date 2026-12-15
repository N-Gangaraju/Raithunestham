package com.raithunestham.farmer.importer;

import java.io.IOException;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

@Component
@ConditionalOnProperty(
        name = "lgd.import.enabled",
        havingValue = "true"
)
public class LgdImportRunner implements CommandLineRunner {

    private final LgdDataImporter importer;

    public LgdImportRunner(LgdDataImporter importer) {
        this.importer = importer;
    }

    @Override
    public void run(String... args) throws IOException {

        System.out.println("Starting Telangana LGD data import...");

        importer.importStates();

        importer.importDistricts();

        importer.importMandals();

        importer.importVillages();

        System.out.println("LGD data import completed successfully!");
    }
}