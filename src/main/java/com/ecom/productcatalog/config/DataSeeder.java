package com.ecom.productcatalog.config;

import com.ecom.productcatalog.model.Product;
import com.ecom.productcatalog.model.Category;
import com.ecom.productcatalog.repository.CategoryRepository;
import com.ecom.productcatalog.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;


@Component
public class DataSeeder implements CommandLineRunner {



    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public DataSeeder(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }


    @Override
    public void run(String... args) {

        // clear old data
        productRepository.deleteAll();
        categoryRepository.deleteAll();

        // ===== Categories =====
        Category electronics = new Category();
        electronics.setName("Electronics");

        Category fashion = new Category();
        fashion.setName("Fashion");

        Category home = new Category();
        home.setName("Home and Kitchen");

        Category books = new Category();
        books.setName("Books");

        Category beauty = new Category();
        beauty.setName("Beauty");

        categoryRepository.saveAll(
                Arrays.asList(electronics, fashion, home, books, beauty)
        );

        // ===== Products =====
        Product smartphone = new Product();
        smartphone.setName("Smartphone");
        smartphone.setDescription("Latest smartphone with amazing features");
        smartphone.setImageUrl("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9");
        smartphone.setPrice(699.0);
        smartphone.setCategory(electronics);

        Product laptop = new Product();
        laptop.setName("Laptop");
        laptop.setDescription("High performance laptop");
        laptop.setImageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8");
        laptop.setPrice(9999.0);
        laptop.setCategory(electronics);

        Product earbuds = new Product();
        earbuds.setName("Wireless Earbuds");
        earbuds.setDescription("Noise cancelling bluetooth earbuds");
        earbuds.setImageUrl("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnq7LrHHHg2CGNjl-M2IQeOc6sd_ffKTZN9A&s");
        earbuds.setPrice(3999.0);
        earbuds.setCategory(electronics);

        Product jacket = new Product();
        jacket.setName("Winter Jacket");
        jacket.setDescription("Warm and stylish winter jacket");
        jacket.setImageUrl("https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSmk0zVX289S15jD3OwU8G_JsMnr0xNke8DAmXCCkoRRrBXJVNGTr633fl2IoVhtUgHUgYVObWOp6yAL4eHFCN9njP29HJdJ80YrHBElxXtZQD0DUnXzwtb");
        jacket.setPrice(2999.0);
        jacket.setCategory(fashion);

        Product shoes = new Product();
        shoes.setName("Running Shoes");
        shoes.setDescription("Comfortable sports running shoes");
        shoes.setImageUrl("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVFa_xpI0W6sJnfmWT-tSlSQMxRQMGVm0wCQ&s");
        shoes.setPrice(2499.0);
        shoes.setCategory(fashion);

        Product blender = new Product();
        blender.setName("Blender");
        blender.setDescription("High speed blender");
        blender.setImageUrl("https://thumbs.dreamstime.com/b/electric-blender-21040441.jpg");
        blender.setPrice(3456.0);
        blender.setCategory(home);

        productRepository.saveAll(
                Arrays.asList(
                        smartphone,
                        laptop,
                        earbuds,
                        jacket,
                        shoes,
                        blender
                )
        );
    }
}
