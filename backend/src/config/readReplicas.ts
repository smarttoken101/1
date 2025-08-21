import knex, { Knex } from 'knex';
import config from '../../knexfile';

const environment = process.env.NODE_ENV || 'development';
const readReplicaConfig: Knex.Config = {
  ...config[environment],
  connection: {
    ...(config[environment].connection as Knex.StaticConnectionConfig),
    host: process.env.DB_READ_REPLICA_HOST || 'localhost',
  },
};

const dbRead = knex(readReplicaConfig);

export default dbRead;
