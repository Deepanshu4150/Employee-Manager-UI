export type Employee = {
  id: string;
  fullName: string;
  code: string;
  department: string;
  manager: string;
  joinedDate: string; // ISO yyyy-mm-dd
  email: string;
  phone: string;
};

export const DEPARTMENTS = [
  "Engineering",
  "Product",
  "Design",
  "Marketing",
  "Sales",
  "Finance",
  "Human Resources",
  "Operations",
  "Customer Success",
  "Legal",
];

export const MANAGERS = [
  "Amelia Chen",
  "Marcus Bennett",
  "Priya Rao",
  "Diego Alvarez",
  "Sofia Rossi",
  "Jordan Blake",
  "Yuki Tanaka",
  "Nadia Hassan",
];

export const INITIAL_EMPLOYEES: Employee[] = [
  { id: "1", fullName: "Elena Whitmore", code: "EMP-1001", department: "Engineering", manager: "Amelia Chen", joinedDate: "2021-03-14", email: "elena.whitmore@northwind.co", phone: "+1 415 555 0134" },
  { id: "2", fullName: "Rajiv Malhotra", code: "EMP-1002", department: "Engineering", manager: "Amelia Chen", joinedDate: "2020-08-02", email: "rajiv.malhotra@northwind.co", phone: "+1 415 555 0198" },
  { id: "3", fullName: "Sofia Ramírez", code: "EMP-1003", department: "Design", manager: "Priya Rao", joinedDate: "2022-11-21", email: "sofia.ramirez@northwind.co", phone: "+1 628 555 0110" },
  { id: "4", fullName: "Kenji Watanabe", code: "EMP-1004", department: "Product", manager: "Marcus Bennett", joinedDate: "2019-06-30", email: "kenji.watanabe@northwind.co", phone: "+1 628 555 0187" },
  { id: "5", fullName: "Amara Okafor", code: "EMP-1005", department: "Marketing", manager: "Jordan Blake", joinedDate: "2023-01-09", email: "amara.okafor@northwind.co", phone: "+1 917 555 0142" },
  { id: "6", fullName: "Lukas Bergström", code: "EMP-1006", department: "Sales", manager: "Diego Alvarez", joinedDate: "2018-05-17", email: "lukas.bergstrom@northwind.co", phone: "+1 917 555 0165" },
  { id: "7", fullName: "Chidera Nwosu", code: "EMP-1007", department: "Finance", manager: "Sofia Rossi", joinedDate: "2020-02-11", email: "chidera.nwosu@northwind.co", phone: "+1 646 555 0173" },
  { id: "8", fullName: "Isabelle Laurent", code: "EMP-1008", department: "Human Resources", manager: "Nadia Hassan", joinedDate: "2017-09-05", email: "isabelle.laurent@northwind.co", phone: "+1 646 555 0129" },
  { id: "9", fullName: "Tomás Ferreira", code: "EMP-1009", department: "Operations", manager: "Yuki Tanaka", joinedDate: "2021-07-28", email: "tomas.ferreira@northwind.co", phone: "+1 213 555 0158" },
  { id: "10", fullName: "Hana Kobayashi", code: "EMP-1010", department: "Engineering", manager: "Amelia Chen", joinedDate: "2022-04-04", email: "hana.kobayashi@northwind.co", phone: "+1 213 555 0191" },
  { id: "11", fullName: "Mateus Silva", code: "EMP-1011", department: "Customer Success", manager: "Jordan Blake", joinedDate: "2023-06-19", email: "mateus.silva@northwind.co", phone: "+1 305 555 0116" },
  { id: "12", fullName: "Aisha Rahman", code: "EMP-1012", department: "Legal", manager: "Nadia Hassan", joinedDate: "2019-12-01", email: "aisha.rahman@northwind.co", phone: "+1 305 555 0148" },
  { id: "13", fullName: "Oliver Grant", code: "EMP-1013", department: "Product", manager: "Marcus Bennett", joinedDate: "2020-10-23", email: "oliver.grant@northwind.co", phone: "+1 512 555 0102" },
  { id: "14", fullName: "Marta Kowalski", code: "EMP-1014", department: "Design", manager: "Priya Rao", joinedDate: "2022-02-14", email: "marta.kowalski@northwind.co", phone: "+1 512 555 0175" },
  { id: "15", fullName: "Noah Fitzgerald", code: "EMP-1015", department: "Sales", manager: "Diego Alvarez", joinedDate: "2021-11-08", email: "noah.fitzgerald@northwind.co", phone: "+1 720 555 0139" },
  { id: "16", fullName: "Leila Haddad", code: "EMP-1016", department: "Marketing", manager: "Jordan Blake", joinedDate: "2023-09-12", email: "leila.haddad@northwind.co", phone: "+1 720 555 0184" },
  { id: "17", fullName: "Sebastián Cruz", code: "EMP-1017", department: "Engineering", manager: "Amelia Chen", joinedDate: "2019-04-22", email: "sebastian.cruz@northwind.co", phone: "+1 415 555 0166" },
  { id: "18", fullName: "Nora Lindqvist", code: "EMP-1018", department: "Finance", manager: "Sofia Rossi", joinedDate: "2022-08-30", email: "nora.lindqvist@northwind.co", phone: "+1 415 555 0121" },
  { id: "19", fullName: "Ravi Iyer", code: "EMP-1019", department: "Operations", manager: "Yuki Tanaka", joinedDate: "2020-01-15", email: "ravi.iyer@northwind.co", phone: "+1 628 555 0154" },
  { id: "20", fullName: "Clara Bianchi", code: "EMP-1020", department: "Customer Success", manager: "Jordan Blake", joinedDate: "2024-02-05", email: "clara.bianchi@northwind.co", phone: "+1 628 555 0177" },
  { id: "21", fullName: "Ethan Brooks", code: "EMP-1021", department: "Engineering", manager: "Amelia Chen", joinedDate: "2023-03-27", email: "ethan.brooks@northwind.co", phone: "+1 646 555 0193" },
  { id: "22", fullName: "Zara Malik", code: "EMP-1022", department: "Product", manager: "Marcus Bennett", joinedDate: "2021-09-16", email: "zara.malik@northwind.co", phone: "+1 646 555 0108" },
  { id: "23", fullName: "Julien Moreau", code: "EMP-1023", department: "Legal", manager: "Nadia Hassan", joinedDate: "2018-11-11", email: "julien.moreau@northwind.co", phone: "+1 917 555 0132" },
  { id: "24", fullName: "Beatrice Novak", code: "EMP-1024", department: "Human Resources", manager: "Nadia Hassan", joinedDate: "2022-05-19", email: "beatrice.novak@northwind.co", phone: "+1 917 555 0180" },
  { id: "25", fullName: "Hiro Yamamoto", code: "EMP-1025", department: "Design", manager: "Priya Rao", joinedDate: "2024-06-03", email: "hiro.yamamoto@northwind.co", phone: "+1 213 555 0147" },
];