const { withClient } = require('../config/db');

exports.createEnterprise = async (req, res, next) => {
  try {
    const created = await withClient(async (client) => {
      const r = await client.query(
        'insert into public.enterprises (name, industry, budget_range, needs) values ($1,$2,$3,$4) returning *',
        [req.body.name || null, req.body.industry, req.body.budget_range, req.body.needs || null],
      );
      return r.rows[0];
    });

    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.listEnterprises = async (_req, res, next) => {
  try {
    const rows = await withClient(async (client) => {
      const r = await client.query('select * from public.enterprises order by created_at desc');
      return r.rows;
    });
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.getEnterpriseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const enterprise = await withClient(async (client) => {
      const r = await client.query('select * from public.enterprises where id = $1', [id]);
      if (!r.rowCount) {
        const e = new Error('Enterprise not found');
        e.status = 404;
        e.expose = true;
        throw e;
      }
      return r.rows[0];
    });
    res.json(enterprise);
  } catch (err) {
    next(err);
  }
};

exports.deleteEnterprise = async (req, res, next) => {
  try {
    const { id } = req.params;
    await withClient(async (client) => {
      const r = await client.query('delete from public.enterprises where id = $1', [id]);
      if (!r.rowCount) {
        const e = new Error('Enterprise not found');
        e.status = 404;
        e.expose = true;
        throw e;
      }
    });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
