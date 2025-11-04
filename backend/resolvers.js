
import { ObjectId } from 'mongodb';

export const resolvers = {
  Query: {
    async getAllEmployees(_, __, { db }) {
      const employees = await db.collection('employees').find({}).project({ name:1, position:1 }).toArray();
      return employees.map(e => ({ id: e._id.toString(), name: e.name, position: e.position }));
    },

    async getEmployeeDetails(_, { id }, { db }) {
      if (!ObjectId.isValid(id)) throw new Error('Invalid employee id');
      const e = await db.collection('employees').findOne({ _id: new ObjectId(id) });
      if (!e) throw new Error('Employee not found');
      return { id: e._id.toString(), name: e.name, position: e.position, department: e.department, salary: e.salary };
    },

    async getEmployeesByDepartment(_, { department }, { db }) {
      const employees = await db.collection('employees').find({ department }).toArray();
      return employees.map(e => ({ id: e._id.toString(), name: e.name, position: e.position, department: e.department, salary: e.salary }));
    },

    async getDepartments(_, __, { db }) {
      const departments = await db.collection('departments').find({}).toArray();
      return departments.map(d => ({ id: d._id.toString(), name: d.name, floor: d.floor }));
    }
  },

  Mutation: {
    async addEmployee(_, { name, position, department, salary }, { db }) {
      if (!name || !position || !department) throw new Error('name, position and department are required');
      const newEmp = { name, position, department, salary: Number(salary) || 0 };
      const res = await db.collection('employees').insertOne(newEmp);
      const created = await db.collection('employees').findOne({ _id: res.insertedId });
      return { id: created._id.toString(), name: created.name, position: created.position, department: created.department, salary: created.salary };
    }
  }
};
