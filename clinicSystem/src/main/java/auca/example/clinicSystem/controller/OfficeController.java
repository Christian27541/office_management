package auca.example.clinicSystem.controller;

import auca.example.clinicSystem.model.Office;
import auca.example.clinicSystem.service.OfficeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/offices")
@CrossOrigin("*")
public class OfficeController {

    @Autowired
    private OfficeService officeService;

    @PostMapping("/save")
    public ResponseEntity<String> saveOffice(@RequestBody Office office) {
        String message = officeService.saveOffice(office);

        if (message.equals("Office has been saved successfully")) {
            return new ResponseEntity<>(message, HttpStatus.CREATED);
        }

        return new ResponseEntity<>(message, HttpStatus.CONFLICT);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Office>> getAllOffices() {
        return new ResponseEntity<>(officeService.getAllOffices(), HttpStatus.OK);
    }

    @DeleteMapping("/delete/{officeNumber}")
    public ResponseEntity<String> deleteOffice(@PathVariable String officeNumber) {
        String message = officeService.deleteOffice(officeNumber);

        if (message.equals("Office has been deleted successfully")) {
            return new ResponseEntity<>(message, HttpStatus.OK);
        }

        if (message.equals("Office not found")) {
            return new ResponseEntity<>(message, HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(message, HttpStatus.CONFLICT);
    }
}
