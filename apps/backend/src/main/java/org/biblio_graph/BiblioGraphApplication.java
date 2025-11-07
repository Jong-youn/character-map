package org.biblio_graph;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;

@SpringBootApplication(exclude={DataSourceAutoConfiguration.class})
public class BiblioGraphApplication {

  public static void main(String[] args) {
		SpringApplication.run(BiblioGraphApplication.class, args);
	}

}
