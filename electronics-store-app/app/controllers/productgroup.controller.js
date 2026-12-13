const db = require("../models");
const { QueryTypes } = require("sequelize");
const ProductGroup = db.productGroups;
const Op = db.Sequelize.Op;

// Create and Save a new ProductGroup
exports.create = (req, res) => {
  // Validate request
  if (!req.body.name) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  // Create a ProductGroup
  const productGroup = {
    name: req.body.name,
    description: req.body.description,
    baseProductGroup: req.body.baseProductGroup || null
  };

  // Save ProductGroup in the database
  ProductGroup.create(productGroup)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the ProductGroup."
      });
    });
};

// Retrieve all ProductGroups from the database.
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  ProductGroup.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving product groups."
      });
    });
};

// Find a single ProductGroup with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  ProductGroup.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find ProductGroup with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving ProductGroup with id=" + id
      });
    });
};

// Update a ProductGroup by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  ProductGroup.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "ProductGroup was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update ProductGroup with id=${id}. Maybe ProductGroup was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating ProductGroup with id=" + id
      });
    });
};

// Delete a ProductGroup with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  ProductGroup.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "ProductGroup was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete ProductGroup with id=${id}. Maybe ProductGroup was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete ProductGroup with id=" + id
      });
    });
};

// Delete all ProductGroups from the database.
exports.deleteAll = (req, res) => {
  ProductGroup.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} ProductGroups were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while removing all product groups."
      });
    });
};

// Custom raw query 5: Find child subgroups for a parent ProductGroup
exports.findSubGroups = (req, res) => {
  const id = req.params.id;

  db.sequelize
    .query(
      'SELECT * FROM productgroups WHERE base_product_group = :id ORDER BY id',
      {
        model: ProductGroup,
        mapToModel: true,
        replacements: { id: id },
        type: QueryTypes.SELECT
      }
    )
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error retrieving subgroups."
      });
    });
};

// Custom raw query 6: Find all root ProductGroups (without parent)
exports.findRootGroups = (req, res) => {
  db.sequelize
    .query(
      'SELECT * FROM productgroups WHERE base_product_group IS NULL ORDER BY id',
      {
        model: ProductGroup,
        mapToModel: true,
        type: QueryTypes.SELECT
      }
    )
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Error retrieving root product groups."
      });
    });
};
