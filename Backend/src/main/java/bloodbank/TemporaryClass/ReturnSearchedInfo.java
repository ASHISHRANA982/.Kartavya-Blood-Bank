package bloodbank.TemporaryClass;


import java.time.LocalDateTime;

public class ReturnSearchedInfo {
    private int quantity;
    private String bloodGroup;
    private String status;
    LocalDateTime collectionDate;
    private String bloodBankAddress;
    private String bloodBankName;
    private String bloodBankEmail;
    private String bloodBankPhoneNo;
    private String bloodBankLicenceType;
    private String bloodBankWorkingHour;

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getBloodGroup() {
        return bloodGroup;
    }

    public void setBloodGroup(String bloodGroup) {
        this.bloodGroup = bloodGroup;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCollectionDate() {
        return collectionDate;
    }

    public void setCollectionDate(LocalDateTime collectionDate) {
        this.collectionDate = collectionDate;
    }

    public String getBloodBankAddress() {
        return bloodBankAddress;
    }

    public void setBloodBankAddress(String bloodBankAddress) {
        this.bloodBankAddress = bloodBankAddress;
    }

    public String getBloodBankName() {
        return bloodBankName;
    }

    public void setBloodBankName(String bloodBankName) {
        this.bloodBankName = bloodBankName;
    }

    public String getBloodBankEmail() {
        return bloodBankEmail;
    }

    public void setBloodBankEmail(String bloodBankEmail) {
        this.bloodBankEmail = bloodBankEmail;
    }

    public String getBloodBankPhoneNo() {
        return bloodBankPhoneNo;
    }

    public void setBloodBankPhoneNo(String bloodBankPhoneNo) {
        this.bloodBankPhoneNo = bloodBankPhoneNo;
    }

    public String getBloodBankLicenceType() {
        return bloodBankLicenceType;
    }

    public void setBloodBankLicenceType(String bloodBankLicenceType) {
        this.bloodBankLicenceType = bloodBankLicenceType;
    }

    public String getBloodBankWorkingHour() {
        return bloodBankWorkingHour;
    }

    public void setBloodBankWorkingHour(String bloodBankWorkingHour) {
        this.bloodBankWorkingHour = bloodBankWorkingHour;
    }
}
