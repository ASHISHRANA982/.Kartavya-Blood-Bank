package bloodbank.TemporaryClass;


import bloodbank.dto.BloodStockDTO;
import bloodbank.entity.BloodStock;
import bloodbank.mapper.BloodStockMapper;
import bloodbank.repository.bloodbank.BloodStockRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import java.util.ArrayList;
import java.util.List;

@Service
public class AutoUpdateClass {
    @Autowired
    private BloodStockRepo bloodStockRepo;
    @Autowired
    private BloodStockConversion bloodStockConversion;


    @Scheduled(cron = "0 0 * * * *")
    @Transactional
    public void updateBloodStockStatus(){

        List<BloodStock>bloodStockList=bloodStockRepo.findAll();

        List<BloodStock>updatedStockList=new ArrayList<>();

        for(BloodStock bloodStock:bloodStockList){
          BloodStockDTO bloodStockDTO= bloodStockConversion.getBloodStockStatus(BloodStockMapper.toBloodStockDTO(bloodStock));

          updatedStockList.add(BloodStockMapper.toBloodStock(bloodStockDTO));
        }

        bloodStockRepo.saveAll(updatedStockList);

    }


}
