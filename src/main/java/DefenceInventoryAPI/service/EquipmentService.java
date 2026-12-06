
package DefenceInventoryAPI.service;

import DefenceInventoryAPI.entity.Equipment;
import DefenceInventoryAPI.repository.EquipmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EquipmentService {

    private final EquipmentRepository repository;

    public EquipmentService(EquipmentRepository repository) {
        this.repository = repository;
    }

    // 1.Add equipment
    public Equipment addEquipment(Equipment equipment) {
        return repository.save(equipment);
    }

    // 2.View all equipment
    public List<Equipment> getAllEquipment() {
        return repository.findAll();
    }

    // 3.Search equipment by ID
    public Equipment getEquipmentById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    // 4.Update equipment
    public Equipment updateEquipment(Integer id, Equipment updatedEquipment) {
        Equipment existing = repository.findById(id).orElse(null);

        if (existing != null) {
            existing.setEquipmentName(updatedEquipment.getEquipmentName());
            existing.setQuantity(updatedEquipment.getQuantity());
            existing.setCondition(updatedEquipment.getCondition());

            return repository.save(existing);
        }

        return null;
    }

    // 5.Delete equipment
    public void deleteEquipment(Integer id) {
        repository.deleteById(id);
    }

    // Low stock alert
    public List<Equipment> getLowStockEquipment(int quantity) {
        return repository.findByQuantityLessThan(quantity);
    }
}
