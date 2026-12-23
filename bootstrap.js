const { connectDB } = require("./db");

async function bootstrab(app,express) {
    let db = undefined
    db = await connectDB(db)
    app.use(express.json())
//====================================================================
// 3=>
    // app.post("/supplier",async (req,res,next)=>{
    //     try {
    //         const {supplier_name,contact_number} = req.body;
    //         const [[result]] = await db.query(`select * from Suppliers where supplier_name=?;`,[supplier_name])

    //         if (result) return res.status(409).json({success:false,message:"Supplier already exist"})
            
    //         await db.query(`insert into Suppliers (supplier_name,contact_number) values(?,?);`,[supplier_name,contact_number])
    //         return res.status(201).json({success:true,message:"Suppliers created successfully"})
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})
    //     }
    // })

    // app.get("/supplier",async(req,res,next)=>{
    //     try {
    //         const [result] = await db.query(`select * from Suppliers;`)

    //         if(!result.length)return res.status(404).json({success:false,message:"No suppliers found"})
    //         return res.status(200).json({success:true,data:result})
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})
    //     }
    // })

    // app.patch("/supplier/:id", async (req, res, next) => {
    // try {
    //     const { id } = req.params;
    //     const { supplier_name, contact_number } = req.body;

    //     if (supplier_name) {
    //         const existenceQuery = `SELECT supplier_id FROM Suppliers WHERE supplier_name=? AND supplier_id != ?`;
    //         const [[isNameExist]] = await db.query(existenceQuery,[supplier_name, id]);
    //         if (isNameExist)
    //             return res.status(409).json({success: false,message: "Supplier name already exists"});
    //     }

    //     const updateQuery = `UPDATE Suppliers SET supplier_name=COALESCE(?,supplier_name),contact_number=COALESCE(?,contact_number) WHERE supplier_id=?`;
    //     const [updateResult] = await db.query(
    //         updateQuery,
    //         [supplier_name, contact_number, id]
    //     );

    //     if (updateResult.affectedRows == 0)
    //         return res.status(404).json({success: false,message: "Supplier not found"});

    //     return res.status(200).json({success: true,message: "Supplier updated successfully"});

    // } catch (error) {
    //     return res.status(500).json({success: false,message: error.message});
    // }


    // });
  
    // app.delete("/supplier/:id",async(req,res,next)=>{
    // try {
    //     const {id} = req.params
    //     const deleteQuery = `delete from Suppliers where supplier_id=? ;`
    //     const [result] = await db.query(deleteQuery,[id])
    //     if(result.affectedRows==1){
    //         return res.status(200).json({
    //         success:true,
    //         message:`Supplier with id ${id} deleted successfully`
    //     })            
    //     }else return res.status(404).json({
    //         success:false,
    //         message:`Supplier with id ${id} is not found to be deleted`
    //     })

    // } catch (error) {
    //     return res.status(500).json({success: false,message: error.message});
    // }
    // })
//====================================================================

// 2=>
    // app.post("/product",async(req,res,next)=>{
    //     try {
    //         const {product_name,price,stock_quantity,supplier_id} = req.body
    //         const [[supplier]] = await db.query(`SELECT * FROM Products WHERE supplier_id=?;`,[supplier_id])
    //         if(!supplier)return res.status(404).json({
    //                 success: false,
    //                 message: "Supplier not found"
    //             });
    //         await db.query(`insert into Products (product_name,price,stock_quantity,supplier_id) 
    //             values(?,?,?,?)`,[product_name,price,stock_quantity,supplier_id])
    //         return res.status(201).json({
    //             success:true,message:"Product added successfully"
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})
    //     }
    // })

    // app.get("/product",async(req,res,next)=>{
    //     try {
    //         const [result] = await db.query(`SELECT * FROM Products;`)
    //         if(!result.length)return res.status(404).json({success:false,message:"No products found"})
    //         return res.status(200).json({success:true,data:result})
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})
    //     }
    // })

    // app.get("/product/:id",async(req,res,next)=>{
    //     try {
    //         const {id} = req.params
    //         const [result] = await db.query(`SELECT * FROM Products WHERE product_id=?`,[id])
    //         if(!result.length) return res.status(404).json({
    //             success:false,
    //             message:"Product does not exsit"
    //         })
    //         return res.status(200).json({
    //             success:true,
    //             data:result
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})
    //     }
    // })

    // app.patch("/product/:id",async(req,res,next)=>{
    //     try {
    //         const {id} =req.params
    //         const{product_name,price,stock_quantity,supplier_id} = req.body
    //         const updateQuery = `UPDATE Products Set product_name=COALESCE(?,product_name),price=COALESCE(?,price),stock_quantity=COALESCE(?,stock_quantity),supplier_id=COALESCE(?,supplier_id)`
    //         const [updateResult] = await db.query(updateQuery,[product_name,price,stock_quantity,supplier_id])
    //         if(updateResult.affectedRows==0)return res.status(404).json({
    //             success:false,message:"Product not found"
    //         })
    //         return res.status(200).json({
    //             success:true,message:"Product updated successfully"
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});
    //     }
    // })

    // app.delete("/product/:id",async(req,res,next)=>{
    //     try {
    //         const {id} = req.params
    //         const deleteQuery = `DELETE FROM Products WHERE product_id=?;`
    //         const [result] = await db.query(deleteQuery,[id])
    //         if (result.affectedRows==1) {
    //             return res.status(200).json({
    //                 success:true,
    //                 message:"Product deleted successfully"
    //             })
    //         }else return res.status(404).json({
    //             success:false,
    //             message:`Product with id ${id} is not found to be deleted`
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});
    //     }
    // })
//=======================================================

// 4=>
//     app.post("/sale",async(req,res,next)=>{
//         try {
//             const {quantity_sold,sale_date,product_id} = req.body
//             const [[product]] = await db.query(`SELECT product_id FROM Products WHERE product_id = ?`,[product_id]);

//             if (!product)return res.status(404).json({
//                     success: false,
//                     message: "Product not found"
//                 });

//             await db.query(`INSERT INTO Sales (quantity_sold,sale_date,product_id)
//                 VALUES(?,?,?)`,[quantity_sold,sale_date,product_id])
//             return res.status(201).json({
//                 success:true,
//                 message:"Sale recorded successfully"
//             })
//         } catch (error) {
//             return res.status(500).json({success:false,message:error.message})
//         }
//     })

//     app.get("/sale",async(req,res,next)=>{
//         try {
//             const [result] = await db.query(`SELECT * FROM Sales;`)
//             if(result.length==0)return res.status(404).json({
//                 success:false,
//                 message:"No sales found"
//             })            
//             return res.status(200).json({
//                 success:true,
//                 data:result
//             })
//         } catch (error) {
//             return res.status(500).json({success:false,message:error.message})
//         }
//     })

//     app.get("/sale/:product_id", async (req, res, next) => {
//     try {
//         const { product_id } = req.params;
//         const [result] = await db.query(`SELECT * FROM Sales WHERE product_id = ?`,[product_id]);

//         if (result.length == 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "No sales found for this product"
//             });
//         }
//         return res.status(200).json({
//             success: true,
//             data: result
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// });
//========================================================

// 5=>
//     app.post("/product/category", async (req, res, next) => {
//     try {
//         await db.query(`ALTER TABLE Products ADD COLUMN Category VARCHAR(50)`);
//         return res.status(200).json({
//             success: true,
//             message: "Category column added successfully"
//         });
//     } catch (error) {
//         return res.status(500).json({success: false,message: error.message});
//     }
//     });

//     app.delete("/product/category", async (req, res, next) => {
//     try {
//         await db.query(`ALTER TABLE Products DROP COLUMN Category;`);
//         return res.status(200).json({
//             success: true,
//             message: "Category column removed successfully"
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
//     });

//     app.patch("/supplier/contact-number", async (req, res, next) => {
//         try {
                
//             await db.query(`ALTER TABLE Suppliers MODIFY COLUMN contact_number VARCHAR(15);`);
//             return res.status(200).json({
//                 success: true,
//                 message: "Contact number modified successfully"
//             });
//         } catch (error) {
//             return res.status(500).json({
//                 success: false,
//                 message: error.message
//             });
//         }
//     });

//     app.patch("/product/name/constraint", async (req, res, next) => {
//     try {
//         await db.query(`ALTER TABLE Products MODIFY COLUMN product_name VARCHAR(50) NOT NULL`);
//         return res.status(200).json({
//             success: true,
//             message: "Product name is now NOT NULL"
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// });
//=========================================================

// 6=>
    // app.post("/supplier",async(req,res,next)=>{
    //     try {
    //         await db.query(`INSERT INTO Suppliers (supplier_name,contact_number) values ('FreshFoods','01001234567');`)
    //         return res.status(201).json({
    //             success:true,
    //             message:"Suppliers created successfully"
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})   
    //     }
    // })

    // app.post("/product",async(req,res,next)=>{
    //     try {
    //         await db.query(`insert into Products (product_name,price,stock_quantity,supplier_id) VALUES 
    //             ('Milk',15.00,50,4),('Bread', 10.00,30,4),('Eggs',20.00,40,4)`)
    //         return res.status(201).json({
    //           success:true,message:"Product added successfully"  
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})
    //     }
    // })

    //     app.post("/sale",async(req,res,next)=>{
    //     try {
    //         await db.query(`INSERT INTO Sales (quantity_sold,sale_date,product_id)
    //             VALUES(2, '2025-05-20',3);`)
    //         return res.status(201).json({
    //             success:true,
    //             message:"Sale recorded successfully"
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success:false,message:error.message})
    //     }
    // })

//==========================================================

// 7=>
    //     app.patch("/product",async(req,res,next)=>{
    //         try {
    //             const [result] = await db.query(`UPDATE Products SET price = 25 WHERE product_name = 'Bread'`);
    //             if (result.affectedRows == 0) return res.status(404).json({
    //                 success:false,
    //                 message: "Product not found"
    //                 });
    //             return res.status(200).json({
    //                 success:true,
    //                 message:"Price updated successfully"
    //             })
    //         } catch (error) {
    //             return res.status(500).json({success:false,message:error.message})
    //         }
    // })    
//==========================================================

// 8=>
    // app.delete("/product",async(req,res,next)=>{
    //     try {
    //         const [result] = await db.query(`DELETE FROM Products WHERE Product_name = 'Eggs'`)
    //         if (result.affectedRows==1) {
    //             return res.status(200).json({
    //                 success:true,
    //                 message:"Product deleted successfully"
    //             })
    //         }else return res.status(404).json({
    //             success:false,
    //             message:`Product is not found to be deleted`
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});   
    //     }
    // })
//==========================================================

// 9=>
    // app.get("/sale/totalQuantitySold",async(req,res,next)=>{
    //     try {
    //         const [result] = await db.query(`select sum(quantity_sold) as  total_quantity_sold from Sales;`)
    //         return res.status(200).json({
    //             success:true,
    //             result
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});
    //     }
    // })
//==========================================================

// 10=>
    // app.get("/productHighestStock",async(req,res,next)=>{
    //     try {
    //         const [result] = await db.query(`SELECT *
    //             FROM Products
    //             ORDER BY stock_quantity DESC
    //             LIMIT 1;`)
    //         return res.status(200).json({success:true,result})
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});
    //     }
    // })
//=============================================================

// 11=>
    // app.get("/supplierStartWithF",async(req,res,next)=>{
    //     try {
    //         const [result] = await db.query(`SELECT * FROM Suppliers
    //             WHERE supplier_name LIKE 'F%'`)
    //         return res.status(200).json({
    //             success:true,
    //             result
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});
    //     }
    // })
//============================================================

// 12=>
    // app.get("/productNeverBeenSold",async (req,res,next)=>{
    //     try {
    //         const[result] = await db.query(`SELECT p.* FROM Products p
    //             LEFT JOIN SALES s
    //             ON p.product_id = s.product_id
    //             WHERE s.product_id IS NULL;`)
    //         return res.status(200).json({
    //             success:true,
    //             result
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});
    //     }
    // })
//=============================================================

// 13=>
    // app.get("/salesWithProductName",async(req,res,next)=>{
    //     try {
    //         const [result] = await db.query(`select s.quantity_sold,s.sale_date,p.product_name
    //             from Sales s
    //             left join Products p
    //             on p.product_id = s.product_id;`)
    //             return res.status(200).json({
    //             success:true,
    //             result
    //         })
    //     } catch (error) {
    //         return res.status(500).json({success: false,message: error.message});   
    //     }
    // })
//==============================================================

}

module.exports = bootstrab;