package bloodbank.exception;


public class BloodBankNotFound extends RuntimeException{
    public BloodBankNotFound(String message){
        super(message);
    }
}
