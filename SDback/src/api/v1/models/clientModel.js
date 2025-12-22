import { Schema, model } from 'mongoose';

const clientSchema = new Schema({
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    index: true, // Facilita buscar clientes por correo
  },
  phone: {
    type: String,
    trim: true,
    required: true,
  },
  taxId: {
    type: String,
    trim: true,
    default: '', // RFC, DNI o NIT para facturación
  },
  address: { // Dirección fiscal o principal del cliente
    street: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
  },
 
}, {
  timestamps: true,
  versionKey: false,
});

clientSchema.virtual('name').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

export const Client = model('Client', clientSchema);