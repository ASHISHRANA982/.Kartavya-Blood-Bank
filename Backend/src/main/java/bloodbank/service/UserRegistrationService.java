package bloodbank.service;


import bloodbank.dto.UserRegistrationDTO;
import bloodbank.entity.UserRegistration;
import bloodbank.exception.UserAlreadyExistException;
import bloodbank.exception.UserNotFound;
import bloodbank.mapper.UserRegistrationMapper;
import bloodbank.repository.UserRegistrationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserRegistrationService {

    @Autowired
    private UserRegistrationRepo registrationRepo;

    @Transactional
    public UserRegistrationDTO UserRegister(UserRegistrationDTO registration){

        if(registration==null){
            throw  new UserNotFound("Invalid Data Try Again");
        }
        if(registrationRepo.existsByEmail(registration.getEmail())){
            throw new UserAlreadyExistException("User already registered with this email.");
        }
        UserRegistration userRegistration= UserRegistrationMapper.toUserRegistration(registration);

        userRegistration =registrationRepo.save(userRegistration);

        return UserRegistrationMapper.toUserRegistrationDTO(userRegistration);
    }

}
