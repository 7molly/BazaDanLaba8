const db = require("../models");
const { QueryTypes } = require("sequelize");
const Goods = db.goods;
const ProductGroup = db.productGroups;
const Op = db.Sequelize.Op;

// Create and Save a new Goods
exports.create = (req, res) => {
  if (!req.body.name || !req.body.article || !req.body.brand || !req.body.groupId) {
    res.status(400).send({
      message: "Fields name, article, brand and groupId are required!"
    });
    return;
  }

  const goods = {
    name: req.body.name,
    article: req.body.article,
    brand: req.body.brand,
    certificate: req.body.certificate || null,
    warrantyMonths: req.body.warrantyMonths || 12,
    description: req.body.description || null,
    groupId: req.body.groupId
  };

  Goods.create(goods)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Goods."
      });
    });
};

// Retrieve all Goods with pagination (pager)
exports.findAllPaged = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const size = Math.max(1, parseInt(req.query.size, 10) || 10);
  const offset = (page - 1) * size;

  try {
    const { count, rows } = await Goods.findAndCountAll({
      limit: size,
      offset: offset,
      order: [["id", "ASC"]]
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows
    });
  } catch (error) {
    console.error("Error fetching paged items:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Retrieve all Goods
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Goods.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving goods."
      });
    });
};

// Find a single Goods with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Goods.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Goods with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Goods with id=" + id
      });
    });
};

// Update a Goods by id
exports.update = (req, res) => {
  const id = req.params.id;

  Goods.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Goods was updated successfully." });
      } else {
        res.send({
          message: `Cannot update Goods with id=${id}. Maybe Goods was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Goods with id=" + id
      });
    });
};

// Delete a Goods by id
exports.delete = (req, res) => {
  const id = req.params.id;

  Goods.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Goods was deleted successfully!" });
      } else {
        res.send({
          message: `Cannot delete Goods with id=${id}. Maybe Goods was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Goods with id=" + id
      });
    });
};

// Delete all Goods
exports.deleteAll = (req, res) => {
  Goods.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Goods were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all goods."
      });
    });
};

// Lab 12: Get product group name for current goods (raw query)
exports.getGoodsGroupName = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      'SELECT pg.name FROM productgroups pg LEFT JOIN goods g ON pg.id = g.group_id WHERE g.id = :id',
      {
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(result => {
      res.send({ name: `${result[0] ? result[0].name : "NO_NAME_ERROR"}` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting product group name."
      });
    });
};

// Lab 12: Get full ProductGroup object for current goods (raw query + mapToModel + replacements)
exports.getGoodsGroup = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      'SELECT pg.* FROM productgroups pg LEFT JOIN goods g ON pg.id = g.group_id WHERE g.id = :id',
      {
        model: ProductGroup,
        mapToModel: true,
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(result => {
      if (result[0]) {
        res.send(result[0]);
      } else {
        res.status(404).send({
          message: `Cannot find ProductGroup for Goods with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting product group."
      });
    });
};

// Custom raw query 1: Find goods by brand
exports.findByBrand = (req, res) => {
  const brand = req.params.brand;

  db.sequelize
    .query(
      'SELECT * FROM goods WHERE LOWER(brand) = LOWER(:brand) ORDER BY id',
      {
        model: Goods,
        mapToModel: true,
        replacements: { brand: brand },
        type: QueryTypes.SELECT
      }
    )
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error retrieving goods by brand."
      });
    });
};

// Custom raw query 2: Find goods by product group id
exports.findByGroup = (req, res) => {
  const groupId = req.params.groupId;

  db.sequelize
    .query(
      'SELECT g.* FROM goods g WHERE g.group_id = :groupId ORDER BY g.id',
      {
        model: Goods,
        mapToModel: true,
        replacements: { groupId: groupId },
        type: QueryTypes.SELECT
      }
    )
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error retrieving goods by group."
      });
    });
};

// Custom raw query 3: Find goods with warranty >= minMonths
exports.findByMinWarranty = (req, res) => {
  const minMonths = parseInt(req.params.minMonths, 10);

  db.sequelize
    .query(
      'SELECT * FROM goods WHERE warranty_months >= :minMonths ORDER BY warranty_months DESC, id ASC',
      {
        model: Goods,
        mapToModel: true,
        replacements: { minMonths: minMonths },
        type: QueryTypes.SELECT
      }
    )
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error retrieving goods by warranty."
      });
    });
};

// Custom raw query 4: Search goods by name substring
exports.searchByName = (req, res) => {
  const keyword = req.params.keyword;

  db.sequelize
    .query(
      'SELECT * FROM goods WHERE name ILIKE :pattern ORDER BY id',
      {
        model: Goods,
        mapToModel: true,
        replacements: { pattern: `%${keyword}%` },
        type: QueryTypes.SELECT
      }
    )
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error searching goods by name."
      });
    });
};
