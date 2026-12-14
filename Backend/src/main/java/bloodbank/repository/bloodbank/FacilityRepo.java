package bloodbank.repository.bloodbank;


import bloodbank.entity.Facility;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FacilityRepo extends JpaRepository<Facility,Integer> {

    List<Facility>findAllByBloodBankId(int id);
}
