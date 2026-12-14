package bloodbank.repository.bloodbank;


import bloodbank.entity.AllBloodbankLogin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AllBloodbankLoginRepo extends JpaRepository<AllBloodbankLogin,Integer> {

    public AllBloodbankLogin findAllLoginByUsername(String username);
    public boolean existsByUsername(String username);
    AllBloodbankLogin findByBloodBankId(Integer bloodBankId);
}
