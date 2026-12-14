package bloodbank.exception;


public class DonorAlreadyExistsException extends RuntimeException{
    public DonorAlreadyExistsException(String message) {
        super(message);
    }
}
