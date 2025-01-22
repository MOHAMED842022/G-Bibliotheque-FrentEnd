import { Livre } from './livre';

export class Reservation {
  id: number;
  livre: Livre;
  priorite: number;
  status: string;
  dateReservation: Date;
}
