package auca.example.clinicSystem.repository;

import auca.example.clinicSystem.model.Office;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OfficeRepository extends JpaRepository<Office, Long> {

    Office findByOfficeNumber(String officeNumber);
}
