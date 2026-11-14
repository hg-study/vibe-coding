package com.example.demo.Config;

import com.example.demo.Domain.Common.Entity.Product;
import com.example.demo.Domain.Common.Entity.ProductColor;
import com.example.demo.Domain.Common.Entity.ProductSize;
import com.example.demo.Domain.Common.Repository.ProductRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

// FN(design/data/products.js)과 동일한 8개 샘플 상품을 최초 1회만 시딩한다.
// 이미 데이터가 존재하면(=관리자가 등록/수정/삭제한 이후) 아무 작업도 하지 않는다.
@Component
@Slf4j
public class ProductDataSeeder implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    private static String img(int id) {
        return "https://picsum.photos/id/" + id + "/800/1000";
    }

    @SafeVarargs
    private static <T> List<T> mlist(T... items) {
        return new ArrayList<>(Arrays.asList(items));
    }

    @Override
    public void run(String... args) {
        if (productRepository.count() > 0) {
            log.info("Product 데이터가 이미 존재하여 시딩을 건너뜁니다. (count={})", productRepository.count());
            return;
        }
        log.info("Product 초기 데이터 시딩 시작...");

        productRepository.save(Product.builder()
                .id("coat-wool-long")
                .name("롱 울 코트")
                .category("아우터")
                .material("울 80% 캐시미어 20%")
                .price(428000L)
                .description("무게감 있는 울 혼방 원단으로 완성한 오버사이즈 롱 코트. 안감 없이도 형태를 유지하는 본딩 공정을 적용해 사계절 걸치기 좋습니다.")
                .care("드라이클리닝 전용. 직사광선을 피해 보관하세요.")
                .colors(mlist(
                        ProductColor.builder().name("세이지").hex("#B7C0A6").build(),
                        ProductColor.builder().name("잉크 블랙").hex("#1B1D18").build(),
                        ProductColor.builder().name("스톤").hex("#CFCABB").build()))
                .sizes(mlist(
                        ProductSize.builder().size("S").inStock(true).build(),
                        ProductSize.builder().size("M").inStock(true).build(),
                        ProductSize.builder().size("L").inStock(true).build(),
                        ProductSize.builder().size("XL").inStock(false).build()))
                .images(mlist(img(1005), img(1011), img(1025)))
                .build());

        productRepository.save(Product.builder()
                .id("shirt-cotton")
                .name("코튼 셔츠")
                .category("상의")
                .material("코튼 100%")
                .price(98000L)
                .description("구김이 적은 밀도 높은 원단으로 제작한 베이직 셔츠. 어깨선을 살짝 내려 편안한 실루엣을 만들었습니다.")
                .care("30도 이하 손세탁 권장. 옷걸이 보관.")
                .colors(mlist(
                        ProductColor.builder().name("오트밀").hex("#DDD6C4").build(),
                        ProductColor.builder().name("잉크 블랙").hex("#1B1D18").build()))
                .sizes(mlist(
                        ProductSize.builder().size("S").inStock(true).build(),
                        ProductSize.builder().size("M").inStock(true).build(),
                        ProductSize.builder().size("L").inStock(true).build(),
                        ProductSize.builder().size("XL").inStock(true).build()))
                .images(mlist(img(1016), img(1027), img(1035)))
                .build());

        productRepository.save(Product.builder()
                .id("pants-wide")
                .name("와이드 팬츠")
                .category("하의")
                .material("울 블렌드")
                .price(142000L)
                .description("허리 밴딩과 절제된 핀턱으로 활동성과 정돈된 라인을 함께 잡은 와이드 팬츠입니다.")
                .care("드라이클리닝 권장.")
                .colors(mlist(
                        ProductColor.builder().name("클레이").hex("#C9AC92").build(),
                        ProductColor.builder().name("잉크 블랙").hex("#1B1D18").build()))
                .sizes(mlist(
                        ProductSize.builder().size("S").inStock(true).build(),
                        ProductSize.builder().size("M").inStock(true).build(),
                        ProductSize.builder().size("L").inStock(false).build(),
                        ProductSize.builder().size("XL").inStock(true).build()))
                .images(mlist(img(1040), img(1043), img(1049)))
                .build());

        productRepository.save(Product.builder()
                .id("bag-tote-canvas")
                .name("캔버스 토트백")
                .category("오브제")
                .material("캔버스 원단")
                .price(76000L)
                .description("가볍게 매일 드는 캔버스 토트백. 안감 포켓 2개로 소지품을 정리하기 좋습니다.")
                .care("물세탁 가능. 원단 결 방향으로 살살 눌러 건조하세요.")
                .colors(mlist(ProductColor.builder().name("스톤").hex("#CFCABB").build()))
                .sizes(mlist(ProductSize.builder().size("ONE SIZE").inStock(true).build()))
                .images(mlist(img(1052), img(1060), img(1074)))
                .build());

        productRepository.save(Product.builder()
                .id("trench-double")
                .name("더블 트렌치")
                .category("아우터")
                .material("코튼 개버딘")
                .price(356000L)
                .description("각진 어깨선과 벨트로 허리를 정리한 더블 브레스티드 트렌치 코트입니다.")
                .care("드라이클리닝 전용.")
                .colors(mlist(
                        ProductColor.builder().name("잉크 블랙").hex("#1B1D18").build(),
                        ProductColor.builder().name("오트밀").hex("#DDD6C4").build()))
                .sizes(mlist(
                        ProductSize.builder().size("S").inStock(true).build(),
                        ProductSize.builder().size("M").inStock(true).build(),
                        ProductSize.builder().size("L").inStock(true).build(),
                        ProductSize.builder().size("XL").inStock(true).build()))
                .images(mlist(img(1080), img(1084), img(1005)))
                .build());

        productRepository.save(Product.builder()
                .id("jacket-quilted-short")
                .name("숏 퀄티드 재킷")
                .category("아우터")
                .material("폴리에스터 충전")
                .price(212000L)
                .description("가벼운 충전재로 부피감 없이 따뜻한 숏 기장 퀄팅 재킷입니다.")
                .care("찬물 단독 세탁, 뉘어서 건조하세요.")
                .colors(mlist(
                        ProductColor.builder().name("오트밀").hex("#DDD6C4").build(),
                        ProductColor.builder().name("세이지").hex("#B7C0A6").build()))
                .sizes(mlist(
                        ProductSize.builder().size("S").inStock(true).build(),
                        ProductSize.builder().size("M").inStock(false).build(),
                        ProductSize.builder().size("L").inStock(true).build(),
                        ProductSize.builder().size("XL").inStock(true).build()))
                .images(mlist(img(1011), img(1016), img(1025)))
                .build());

        productRepository.save(Product.builder()
                .id("blazer-setup")
                .name("셋업 블레이저")
                .category("아우터")
                .material("울 블렌드")
                .price(268000L)
                .description("팬츠와 세트로 구성 가능한 테일러드 블레이저. 어깨 패드를 최소화해 자연스럽습니다.")
                .care("드라이클리닝 권장.")
                .colors(mlist(
                        ProductColor.builder().name("클레이").hex("#C9AC92").build(),
                        ProductColor.builder().name("잉크 블랙").hex("#1B1D18").build()))
                .sizes(mlist(
                        ProductSize.builder().size("S").inStock(true).build(),
                        ProductSize.builder().size("M").inStock(true).build(),
                        ProductSize.builder().size("L").inStock(true).build(),
                        ProductSize.builder().size("XL").inStock(false).build()))
                .images(mlist(img(1027), img(1035), img(1040)))
                .build());

        productRepository.save(Product.builder()
                .id("cardigan-knit")
                .name("니트 가디건")
                .category("상의")
                .material("울 혼방")
                .price(132000L)
                .description("적당한 두께감의 리브 니트 가디건. 혼자서도, 레이어드로도 활용하기 좋습니다.")
                .care("울 전용 중성세제로 손세탁, 뉘어서 건조하세요.")
                .colors(mlist(
                        ProductColor.builder().name("스톤").hex("#CFCABB").build(),
                        ProductColor.builder().name("세이지").hex("#B7C0A6").build()))
                .sizes(mlist(
                        ProductSize.builder().size("S").inStock(true).build(),
                        ProductSize.builder().size("M").inStock(true).build(),
                        ProductSize.builder().size("L").inStock(true).build(),
                        ProductSize.builder().size("XL").inStock(true).build()))
                .images(mlist(img(1043), img(1049), img(1052)))
                .build());

        log.info("Product 초기 데이터 시딩 완료 (8건).");
    }
}
