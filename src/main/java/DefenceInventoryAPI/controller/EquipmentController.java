
package DefenceInventoryAPI.controller;
import DefenceInventoryAPI.entity.Equipment;
import DefenceInventoryAPI.service.EquipmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/equipment")
public class EquipmentController {

    private final EquipmentService service;

    public EquipmentController(EquipmentService service) {
        this.service = service;
    }

    // 1. Add equipment
    @PostMapping
    public Equipment addEquipment(@RequestBody Equipment equipment) {
        return service.addEquipment(equipment);
    }

    // 2. View all equipment
    @GetMapping
    public List<Equipment> getAllEquipment() {
        return service.getAllEquipment();
    }

    // 3. Search equipment by ID
    @GetMapping("/{id}")
    public Equipment getEquipmentById(@PathVariable Integer id) {
        return service.getEquipmentById(id);
    }

    // 4. Update equipment
    @PutMapping("/{id}")
    public Equipment updateEquipment(
            @PathVariable Integer id,
            @RequestBody Equipment equipment) {
        return service.updateEquipment(id, equipment);
    }

    // 5. Delete equipment
    @DeleteMapping("/{id}")
    public void deleteEquipment(@PathVariable Integer id) {
        service.deleteEquipment(id);
    }

    // 6. Low stock alert
    @GetMapping("/low-stock/{quantity}")
    public List<Equipment> getLowStockEquipment(@PathVariable int quantity) {
        return service.getLowStockEquipment(quantity);
    }
}