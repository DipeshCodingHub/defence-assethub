package DefenceInventoryAPI.repository;

import DefenceInventoryAPI.entity.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EquipmentRepository extends JpaRepository<Equipment,Integer> {
    List<Equipment> findByQuantityLessThan(int quantity);
}
