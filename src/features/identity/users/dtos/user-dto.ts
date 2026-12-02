import { AddressDTO } from "./address-dto";

export class UserDTO {
  id?: number;
  name?: string;
  email?: string;
  active?: boolean;
  telephone?: string;
  photoContentType?: string;
  address?: AddressDTO;
  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: string;
  updatedBy?: string;


  constructor(user?: Partial<UserDTO>) {
    if (user != null) {
      this.id = user.id;
      this.name = user.name;
      this.email = user.email;
      this.active = user.active;
      this.telephone = user.telephone;
      this.photoContentType = user.photoContentType;
      this.address = user.address;
      this.createdBy = user.createdBy;
      this.updatedBy = user.updatedBy;
      if (user.createdAt != null) this.createdAt = new Date(user.createdAt);
      if (user.updatedAt != null) this.updatedAt = new Date(user.updatedAt);
    }
  }
}
