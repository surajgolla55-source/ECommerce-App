package com.telusko.SpringEcom.service;

import com.telusko.SpringEcom.model.Product;
import com.telusko.SpringEcom.repo.ProductRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepo productRepo;

    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }

    public Product getProductById(int id) {
        return productRepo.findById(id).orElse(null);
    }

    public Product addProduct(Product product, MultipartFile image) throws IOException {
        product.setImageName(image.getOriginalFilename());
        product.setImageType(image.getContentType());
        product.setImageData(image.getBytes());
        return productRepo.save(product);
    }

    // FIX: now receives the id explicitly and fetches the existing product first.
    // Also handles the case where no new image is provided (keeps existing image).
    public Product updateProduct(int id, Product updatedData, MultipartFile image) throws IOException {
        Product existing = productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found: " + id));

        existing.setName(updatedData.getName());
        existing.setDescription(updatedData.getDescription());
        existing.setBrand(updatedData.getBrand());
        existing.setPrice(updatedData.getPrice());
        existing.setCategory(updatedData.getCategory());
        existing.setReleaseDate(updatedData.getReleaseDate());
        existing.setProductAvailable(updatedData.isProductAvailable());
        existing.setStockQuantity(updatedData.getStockQuantity());

        // Only update image if a real file was provided
        if (image != null && !image.isEmpty()) {
            existing.setImageName(image.getOriginalFilename());
            existing.setImageType(image.getContentType());
            existing.setImageData(image.getBytes());
        }

        return productRepo.save(existing);
    }

    public void deleteProduct(int id) {
        productRepo.deleteById(id);
    }

    public List<Product> searchProducts(String keyword) {
        return productRepo.searchProducts(keyword);
    }
}