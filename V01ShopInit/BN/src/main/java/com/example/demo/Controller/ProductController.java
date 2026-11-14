package com.example.demo.Controller;

import com.example.demo.Domain.Common.Dtos.ColorDTO;
import com.example.demo.Domain.Common.Dtos.ProductDTO;
import com.example.demo.Domain.Common.Dtos.SizeDTO;
import com.example.demo.Domain.Common.Entity.Product;
import com.example.demo.Domain.Common.Entity.ProductColor;
import com.example.demo.Domain.Common.Entity.ProductSize;
import com.example.demo.Domain.Common.Repository.ProductRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@Slf4j
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    // ---------------------------------------------------------
    // 공개 API - 상품 조회
    // ---------------------------------------------------------
    @GetMapping(value = "/products", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<ProductDTO>> list() {
        log.info("GET /products...");
        List<ProductDTO> result = productRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
        return new ResponseEntity<>(result, HttpStatus.OK);
    }

    @GetMapping(value = "/products/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ProductDTO> detail(@PathVariable String id) {
        log.info("GET /products/{}...", id);
        Optional<Product> product = productRepository.findById(id);
        return product.map(p -> new ResponseEntity<>(toDTO(p), HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // ---------------------------------------------------------
    // 관리자 API - 상품 등록/수정/삭제 (ROLE_ADMIN, SecurityConfig에서 권한 검사)
    // ---------------------------------------------------------
    @PostMapping(value = "/admin/products", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ProductDTO> create(@RequestBody ProductDTO dto) {
        log.info("POST /admin/products..." + dto);
        Product product = toEntity(dto, UUID.randomUUID().toString());
        productRepository.save(product);
        return new ResponseEntity<>(toDTO(product), HttpStatus.OK);
    }

    @PutMapping(value = "/admin/products/{id}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ProductDTO> update(@PathVariable String id, @RequestBody ProductDTO dto) {
        log.info("PUT /admin/products/{}...{}", id, dto);
        if (!productRepository.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        Product product = toEntity(dto, id);
        productRepository.save(product);
        return new ResponseEntity<>(toDTO(product), HttpStatus.OK);
    }

    @DeleteMapping(value = "/admin/products/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<String> delete(@PathVariable String id) {
        log.info("DELETE /admin/products/{}...", id);
        if (!productRepository.existsById(id)) {
            return new ResponseEntity<>("not found", HttpStatus.NOT_FOUND);
        }
        productRepository.deleteById(id);
        return new ResponseEntity<>("success", HttpStatus.OK);
    }

    // ---------------------------------------------------------
    // Entity <-> DTO 매핑
    // ---------------------------------------------------------
    private ProductDTO toDTO(Product p) {
        return ProductDTO.builder()
                .id(p.getId())
                .name(p.getName())
                .category(p.getCategory())
                .material(p.getMaterial())
                .price(p.getPrice())
                .description(p.getDescription())
                .care(p.getCare())
                .colors(p.getColors().stream()
                        .map(c -> ColorDTO.builder().name(c.getName()).hex(c.getHex()).build())
                        .collect(Collectors.toList()))
                .sizes(p.getSizes().stream()
                        .map(s -> SizeDTO.builder().size(s.getSize()).inStock(s.isInStock()).build())
                        .collect(Collectors.toList()))
                .images(p.getImages())
                .build();
    }

    private Product toEntity(ProductDTO dto, String id) {
        return Product.builder()
                .id(id)
                .name(dto.getName())
                .category(dto.getCategory())
                .material(dto.getMaterial())
                .price(dto.getPrice())
                .description(dto.getDescription())
                .care(dto.getCare())
                .colors(dto.getColors() == null ? new ArrayList<>() : dto.getColors().stream()
                        .map(c -> ProductColor.builder().name(c.getName()).hex(c.getHex()).build())
                        .collect(Collectors.toList()))
                .sizes(dto.getSizes() == null ? new ArrayList<>() : dto.getSizes().stream()
                        .map(s -> ProductSize.builder().size(s.getSize()).inStock(s.isInStock()).build())
                        .collect(Collectors.toList()))
                .images(dto.getImages() == null ? new ArrayList<>() : new ArrayList<>(dto.getImages()))
                .build();
    }
}
