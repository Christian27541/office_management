package auca.example.clinicSystem.service;

import auca.example.clinicSystem.model.Office;
import auca.example.clinicSystem.repository.OfficeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OfficeService {

    @Autowired
    private OfficeRepository officeRepository;

    public String saveOffice(Office office) {
        if (office.getOfficeNumber() == null || office.getOfficeNumber().isBlank()
                || office.getName() == null || office.getName().isBlank()) {
            return "Office number and name are required";
        }

        if (officeRepository.findByOfficeNumber(office.getOfficeNumber()) != null) {
            return "Office number already exists";
        }

        officeRepository.save(office);
        return "Office has been saved successfully";
    }

    public List<Office> getAllOffices() {
        return officeRepository.findAll();
    }

    public String deleteOffice(String officeNumber) {
        Office office = officeRepository.findByOfficeNumber(officeNumber);

        if (office == null) {
            return "Office not found";
        }

        try {
            officeRepository.delete(office);
            officeRepository.flush();
            return "Office has been deleted successfully";
        } catch (DataIntegrityViolationException exception) {
            return "Office cannot be deleted because it is in use";
        }
    }
}
